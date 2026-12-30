<script setup>
import { computed, ref } from 'vue'
import { PASS, saveQuiz } from '@/lib/progress.js'

const props = defineProps({ quiz: Array, day: Number })
const chosen = ref({})
const submitted = ref(false)
const score = computed(() => props.quiz.filter((q, i) => chosen.value[i] === q.answer).length)
const need = Math.ceil(props.quiz.length * PASS)

function submit() {
  submitted.value = true
  saveQuiz(props.day, score.value)
}
function retry() {
  chosen.value = {}
  submitted.value = false
}
function cls(q, i, o) {
  if (!submitted.value) return ''
  if (o === q.answer) return 'right'
  return chosen.value[i] === o ? 'wrong' : ''
}
</script>

<template>
  <fieldset v-for="(q, i) in quiz" :key="i" class="card" :disabled="submitted">
    <legend>{{ i + 1 }}. {{ q.q }}</legend>
    <label v-for="(opt, o) in q.options" :key="o" class="option" :class="cls(q, i, o)">
      <input v-model="chosen[i]" type="radio" :name="`q${i}`" :value="o" /> {{ opt }}
    </label>
    <p v-if="submitted" class="muted">{{ q.explain }}</p>
  </fieldset>
  <div class="card actions">
    <template v-if="submitted">
      <b :class="score >= need ? 'ok' : 'bad'">Natija: {{ score }} / {{ quiz.length }}</b>
      <span class="muted">O'tish uchun {{ need }} ta kerak.</span>
      <button class="btn" @click="retry">Qayta ishlash</button>
    </template>
    <button v-else class="btn primary" :disabled="Object.keys(chosen).length < quiz.length" @click="submit">Testni tekshirish</button>
  </div>
</template>
