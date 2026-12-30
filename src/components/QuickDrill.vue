<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { speak } from '@/lib/text.js'
import { canRecognize, useRecognizer } from '@/lib/voice.js'

const SECONDS = 7
const props = defineProps({ items: Array })
const { listening, heard, error, listen, stop } = useRecognizer()

const queue = ref([])
const phase = ref('idle') // idle | answer | check | end
const left = ref(SECONDS)
const hard = ref(new Set())
const item = computed(() => queue.value[0])
let timer = null

function begin() {
  queue.value = [...props.items]
  hard.value = new Set()
  ask()
}
function ask() {
  phase.value = 'answer'
  left.value = SECONDS
  heard.value = ''
  timer = setInterval(() => {
    left.value--
    if (left.value <= 0) reveal()
  }, 1000)
  if (canRecognize.value) listen()
}
function reveal() {
  clearInterval(timer)
  stop()
  phase.value = 'check'
  speak(item.value[1])
}
// Qiyin gap navbat oxiriga qaytadi va yana so'raladi
function rate(ok) {
  const [cur, ...rest] = queue.value
  if (!ok) hard.value.add(cur[1])
  queue.value = ok ? rest : [...rest, cur]
  if (queue.value.length) ask()
  else phase.value = 'end'
}
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <section class="card">
    <h2>2. Tez javob</h2>
    <template v-if="phase === 'idle'">
      <p>O'zbekcha gap chiqadi. {{ SECONDS }} soniyada uni inglizcha ayting, keyin to'g'ri javobni eshitasiz.</p>
      <button class="btn primary" @click="begin">Boshlash</button>
    </template>
    <template v-else-if="phase === 'end'">
      <p class="ok">Tugadi! {{ items.length - hard.size }} / {{ items.length }} tasini birinchi urinishda aytdingiz.</p>
      <button class="btn" @click="begin">Yana bir marta</button>
    </template>
    <template v-else>
      <p class="muted small">Qoldi: {{ queue.length }} ta</p>
      <p class="sentence">{{ item[0] }}</p>
      <template v-if="phase === 'answer'">
        <p class="timer" role="timer">{{ left }}</p>
        <button class="btn" @click="reveal">Aytdim, javobni ko'rsat</button>
      </template>
      <template v-else>
        <p class="sentence ok" lang="en">{{ item[1] }} <button class="icon" aria-label="Tinglash" @click="speak(item[1])">🔊</button></p>
        <div class="actions">
          <button class="btn primary" @click="rate(true)">To'g'ri aytdim</button>
          <button class="btn" @click="rate(false)">Qiyin bo'ldi, yana so'ra</button>
        </div>
      </template>
      <p v-if="heard" class="muted small">Eshitilgani: <span lang="en">{{ heard }}</span></p>
      <p v-else-if="listening" class="muted small">Tinglayapman…</p>
      <p v-if="error" class="bad" role="alert">{{ error }}</p>
    </template>
  </section>
</template>
