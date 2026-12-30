<script setup>
import { computed, ref } from 'vue'
import { isCorrect, solution, speak } from '@/lib/text.js'
import { isDone, markDone } from '@/lib/progress.js'

const props = defineProps({ ex: Object, day: Number, index: Number })

const value = ref('')
const picked = ref([])
const result = ref('') // '', 'ok', 'bad'
const showHint = ref(false)
const showAnswer = ref(false)

const isOrder = computed(() => props.ex.type === 'order')
const done = computed(() => isDone(props.day, props.ex.id))
// So'zlar alifbo tartibida: javob ko'rinib qolmaydi
const chips = computed(() =>
  (props.ex.words || []).map((w, i) => ({ w, i })).sort((a, b) => a.w.toLowerCase().localeCompare(b.w.toLowerCase())),
)
const sentence = computed(() => picked.value.map((i) => props.ex.words[i]).join(' '))

function pick(i) {
  picked.value.push(i)
  result.value = ''
}
function unpick() {
  picked.value.pop()
  result.value = ''
}
function check() {
  const ok = isCorrect(props.ex, isOrder.value ? sentence.value : value.value)
  result.value = ok ? 'ok' : 'bad'
  // Javobni ko'rib yozilgan mashq hisoblanmaydi
  if (ok && !showAnswer.value) markDone(props.day, props.ex.id)
}
function retry() {
  showAnswer.value = false
  value.value = ''
  picked.value = []
  result.value = ''
}
</script>

<template>
  <form class="card" @submit.prevent="check">
    <p><b>{{ index + 1 }}.</b> {{ ex.prompt }} <span v-if="done" class="tag">✓ bajarildi</span></p>
    <p v-if="ex.text" class="sentence" lang="en">{{ ex.text }}</p>
    <pre v-if="ex.code"><code>{{ ex.code }}</code></pre>

    <template v-if="isOrder">
      <p class="sentence build" lang="en">{{ sentence || '…' }}</p>
      <div class="actions">
        <button v-for="c in chips" :key="c.i" type="button" class="chip" :disabled="picked.includes(c.i)" @click="pick(c.i)">{{ c.w }}</button>
        <button type="button" class="link" :disabled="!picked.length" @click="unpick">← orqaga</button>
      </div>
    </template>
    <input v-else v-model="value" :aria-label="`${index + 1}-mashq javobi`" placeholder="Javobingiz" autocomplete="off" autocapitalize="off" spellcheck="false" @input="result = ''" />

    <div class="actions">
      <button class="btn primary">Tekshirish</button>
      <button v-if="ex.hint" type="button" class="link" @click="showHint = !showHint">Yordam</button>
      <button v-if="!showAnswer" type="button" class="link" @click="showAnswer = true">Javobni ko'rish</button>
      <button v-else type="button" class="link" @click="retry">Yopib, qayta yozish</button>
    </div>
    <p v-if="showHint" class="muted">{{ ex.hint }}</p>
    <p v-if="showAnswer">Javob: <b>{{ solution(ex) }}</b></p>
    <p v-if="result" role="status" :class="result">
      {{ result === 'ok' ? "To'g'ri!" : "Hali to'g'ri emas. Yana urinib ko'ring." }}
      <button v-if="result === 'ok' && isOrder" type="button" class="icon" aria-label="Tinglash" @click="speak(sentence)">🔊</button>
    </p>
  </form>
</template>
