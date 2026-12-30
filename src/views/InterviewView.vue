<script setup>
import { computed, onBeforeUnmount, ref, toRaw, watch } from 'vue'
import { useRoute } from 'vue-router'
import { DAYS } from '@/content/days/index.js'
import { account } from '@/lib/account.js'
import { setSpoke } from '@/lib/progress.js'
import { listSessions, removeSession, saveSession } from '@/lib/recordings.js'
import { speak } from '@/lib/text.js'
import { useRecorder } from '@/lib/voice.js'

const SECONDS = 60
const COUNT = 5
const route = useRoute()
const level = computed(() => Number(route.params.n))
const days = computed(() => DAYS.filter((d) => d.day <= level.value))

const phase = ref('intro') // intro | listen | record | end
const questions = ref([])
const at = ref(0)
const left = ref(SECONDS)
const saveError = ref('')
const { recording, error, start, stop } = useRecorder()
let session = null
let timer = null
let gone = false

// ---------- oldingi yozuvlar ----------
const history = ref([])
let urls = []
function clearUrls() {
  urls.forEach((u) => URL.revokeObjectURL(u))
  urls = []
}
async function load() {
  try {
    const list = await listSessions(account.user?.uid)
    if (gone) return
    clearUrls()
    history.value = list.map((s) => ({
      ...s,
      items: s.items.map((x) => {
        const url = URL.createObjectURL(x.blob)
        urls.push(url)
        return { q: x.q, sec: x.sec, url }
      }),
    }))
  } catch (e) {
    console.error(e)
    saveError.value = "Bu brauzer yozuvlarni saqlay olmayapti. Mashqni qilsangiz bo'ladi, lekin yozuvlar qolmaydi."
  }
}
watch(() => account.user?.uid, load, { immediate: true })

// Birinchi savol har safar bir xil, shuning uchun uni solishtirish oson
const compare = computed(() =>
  history.value.filter((s) => s.items[0]?.q === DAYS[0].speaking.question).map((s) => ({ ...s, first: s.items[0] })).reverse(),
)
const when = (t) => {
  const d = new Date(t)
  const p = (x) => String(x).padStart(2, '0')
  return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()}, ${p(d.getHours())}:${p(d.getMinutes())}`
}
async function remove(s) {
  if (!confirm("Bu interview yozuvi o'chirilsinmi?")) return
  await removeSession(s.id)
  load()
}

// ---------- interview ----------
function begin() {
  const [first, ...rest] = days.value.map((d) => d.speaking)
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[rest[i], rest[j]] = [rest[j], rest[i]]
  }
  questions.value = [first, ...rest].slice(0, COUNT)
  session = { id: crypto.randomUUID(), level: level.value, date: Date.now(), items: [] }
  at.value = 0
  saveError.value = ''
  ask()
}
async function ask() {
  phase.value = 'listen'
  await speak(questions.value[at.value].question)
  if (gone) return
  if (!(await start())) return
  phase.value = 'record'
  left.value = SECONDS
  timer = setInterval(() => {
    left.value--
    if (left.value <= 0) next()
  }, 1000)
}
async function next() {
  if (phase.value !== 'record') return
  clearInterval(timer)
  phase.value = 'listen'
  const sec = SECONDS - left.value
  const blob = await stop()
  session.items.push({ q: questions.value[at.value].question, blob, sec })
  try {
    // Har javobdan keyin saqlaymiz: yarmida to'xtasa ham yozuv qoladi
    await saveSession(toRaw(session), account.user?.uid)
  } catch (e) {
    console.error(e)
    saveError.value = 'Yozuv saqlanmadi. Brauzer xotirasida joy qolmagan bo\'lishi mumkin.'
  }
  if (gone) return
  if (at.value + 1 < questions.value.length) {
    at.value++
    return ask()
  }
  setSpoke(`i${level.value}`, true)
  phase.value = 'end'
  load()
}
onBeforeUnmount(() => {
  gone = true
  clearInterval(timer)
  window.speechSynthesis?.cancel()
  clearUrls()
})
</script>

<template>
  <p v-if="level % 5 || !days.length || level > DAYS.length">Bunday interview yo'q. <RouterLink to="/">Bosh sahifa</RouterLink></p>
  <template v-else>
    <p class="muted">1–{{ level }}-kunlar</p>
    <h1>Mini interview</h1>

    <section v-if="phase === 'intro' || phase === 'end'" class="card">
      <p v-if="phase === 'end'" class="ok"><b>Interview tugadi.</b> Yozuvlaringizni pastda eshiting.</p>
      <p>{{ COUNT }} ta savol, har biriga {{ SECONDS }} soniya. Savol ovoz bilan beriladi, keyin yozish o'zi boshlanadi. Namuna yo'q, xuddi haqiqiy interview'dagidek.</p>
      <p v-if="saveError" class="bad" role="alert">{{ saveError }}</p>
      <button class="btn primary" @click="begin">{{ phase === 'end' ? 'Yana bir marta' : 'Boshlash' }}</button>
    </section>

    <section v-else class="card">
      <p class="muted">{{ at + 1 }} / {{ questions.length }}-savol</p>
      <p class="sentence" lang="en">{{ questions[at].question }}</p>
      <template v-if="phase === 'record'">
        <p class="timer" role="timer">{{ left }}</p>
        <p v-if="recording" class="bad">● Yozilyapti, gapiring</p>
        <button class="btn primary" @click="next">{{ at + 1 < questions.length ? 'Keyingi savol' : 'Tugatish' }}</button>
      </template>
      <template v-else-if="error">
        <p class="bad" role="alert">{{ error }}</p>
        <button class="btn" @click="ask">Qayta urinish</button>
      </template>
      <p v-else class="muted">Savolni tinglang…</p>
      <p v-if="saveError" class="bad" role="alert">{{ saveError }}</p>
    </section>

    <template v-if="history.length && (phase === 'intro' || phase === 'end')">
      <section v-if="compare.length > 1" class="card">
        <h2>Oldin va hozir</h2>
        <p class="muted" lang="en">{{ DAYS[0].speaking.question }}</p>
        <div v-for="s in compare" :key="s.id">
          <p class="small">{{ s.level }}-kun, {{ when(s.date) }} · {{ s.first.sec }} soniya</p>
          <audio :src="s.first.url" controls></audio>
        </div>
      </section>
      <h2>Yozuvlarim</h2>
      <p class="muted small">Ovozlar faqat shu qurilmada saqlanadi.</p>
      <details v-for="s in history" :key="s.id" class="card">
        <summary>{{ s.level }}-kun interview'si, {{ when(s.date) }} · {{ s.items.length }} ta javob</summary>
        <div v-for="(x, k) in s.items" :key="k">
          <p lang="en">{{ x.q }} <span class="muted small">{{ x.sec }} s</span></p>
          <audio :src="x.url" controls></audio>
        </div>
        <button class="link" @click="remove(s)">Yozuvni o'chirish</button>
      </details>
    </template>
  </template>
</template>
