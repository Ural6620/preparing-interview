<script setup>
import { computed, ref } from 'vue'
import { compareSpeech, plain, speak, speakable } from '@/lib/text.js'
import { canRecognize, useRecognizer, useRecorder } from '@/lib/voice.js'

const props = defineProps({ lines: Array })
const list = computed(() => props.lines.filter((l) => speakable(l.en)))
const i = ref(0)
const line = computed(() => list.value[i.value])
const result = ref(null)
const missed = computed(() => result.value.filter((w) => !w.ok).length)

const { listening, heard, error, listen, stop } = useRecognizer()
const { recording, url, error: recError, toggle } = useRecorder()

async function repeat() {
  if (listening.value) return stop()
  result.value = null
  const at = i.value
  const text = await listen()
  if (text && at === i.value) result.value = compareSpeech(line.value.en, text)
}
function move(step) {
  stop()
  i.value += step
  result.value = null
  heard.value = ''
}
</script>

<template>
  <section class="card">
    <h2>1. Eshiting va takrorlang</h2>
    <p class="muted small">{{ i + 1 }} / {{ list.length }}</p>
    <p class="sentence" lang="en">
      <template v-if="result"><span v-for="(w, k) in result" :key="k" :class="w.ok ? 'ok' : 'miss'">{{ w.word + ' ' }}</span></template>
      <template v-else>{{ plain(line.en) }}</template>
    </p>
    <p class="muted small">{{ plain(line.uz) }}</p>
    <div class="actions">
      <button class="btn" :disabled="listening || recording" @click="speak(line.en)">🔊 Eshitish</button>
      <button v-if="canRecognize" class="btn" :class="{ rec: listening }" @click="repeat">{{ listening ? "■ To'xtatish" : '● Takrorlash' }}</button>
      <button v-else class="btn" :class="{ rec: recording }" @click="toggle">{{ recording ? "■ To'xtatish" : '● Yozib olish' }}</button>
    </div>
    <div role="status">
      <p v-if="listening" class="muted">Tinglayapman… {{ heard }}</p>
      <template v-else-if="result">
        <p :class="missed ? 'bad' : 'ok'">{{ missed ? `${missed} ta so'z boshqacha eshitildi. Yana bir marta eshitib, takrorlang.` : "Hamma so'z aniq eshitildi!" }}</p>
        <p class="muted small">Eshitilgani: <span lang="en">{{ heard }}</span></p>
      </template>
      <p v-if="error || recError" class="bad">{{ error || recError }}</p>
    </div>
    <audio v-if="!canRecognize && url" :src="url" controls></audio>
    <div class="actions">
      <button class="btn" :disabled="i === 0" @click="move(-1)">← Oldingi</button>
      <button class="btn" :disabled="i === list.length - 1" @click="move(1)">Keyingi gap →</button>
    </div>
  </section>
</template>
