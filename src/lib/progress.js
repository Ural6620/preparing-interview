import { reactive } from 'vue'
import { DAYS } from '@/content/days/index.js'

const KEY = 'english-java:v1'
export const PASS = 0.8

// Mini interview'lar ham shu yerda: kaliti i5, i10, i15, faqat spoke ishlatiladi.
// { [day]: { ex: { [id]: true }, quiz: eng yaxshi ball, spoke: true } }
const state = reactive(readGuest())
let cloud = null // akkauntga kirilganda: { save, receive }

// Loginsiz progress shu brauzerda turadi. Akkauntga kirilganda u akkauntga qo'shiladi va bu yerdan o'chadi.
function readGuest() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {}
  } catch {
    return {}
  }
}
function writeGuest(data) {
  try {
    if (data) localStorage.setItem(KEY, JSON.stringify(data))
    else localStorage.removeItem(KEY)
  } catch {
    // brauzer xotirasi yopiq bo'lsa, progress faqat shu oynada qoladi
  }
}

function replaceState(data) {
  for (const n of Object.keys(state)) if (!data[n]) delete state[n]
  Object.assign(state, data)
}

// Ikki progressdan yaxshisi qoladi: hech narsa yo'qolmaydi
export function mergeProgress(a, b) {
  const out = {}
  for (const n of new Set([...Object.keys(a), ...Object.keys(b)])) {
    out[n] = {
      ex: { ...a[n]?.ex, ...b[n]?.ex },
      quiz: Math.max(a[n]?.quiz || 0, b[n]?.quiz || 0),
      spoke: !!(a[n]?.spoke || b[n]?.spoke),
    }
  }
  return out
}

export function attachCloud(save) {
  let guest = readGuest()
  let sent = false
  const me = {
    save,
    receive(lessons, fromServer) {
      if (cloud !== me) return
      const merged = mergeProgress(lessons, guest)
      replaceState(merged)
      // Serverdagi holatni ko'rmasdan yozsak, u yerdagi yaxshiroq ball o'chib ketishi mumkin
      if (!fromServer || sent) return
      sent = true
      if (!Object.keys(guest).length) return
      save(merged).then(
        () => {
          guest = {}
          writeGuest(null)
        },
        () => {},
      )
    },
  }
  cloud = me
  return me
}

export function detachCloud() {
  cloud = null
  replaceState(readGuest())
}

function update(n, patch) {
  const old = state[n] || { ex: {}, quiz: 0, spoke: false }
  state[n] = { ...old, ...patch, ex: { ...old.ex, ...patch.ex } }
  if (cloud) cloud.save({ [n]: patch }).catch(() => {})
  else writeGuest(state)
}

export const isDone = (n, id) => !!state[n]?.ex?.[id]
export const markDone = (n, id) => isDone(n, id) || update(n, { ex: { [id]: true } })
export const saveQuiz = (n, score) => score > (state[n]?.quiz || 0) && update(n, { quiz: score })
export const isSpoken = (n) => !!state[n]?.spoke
export const setSpoke = (n, v) => update(n, { spoke: v })

export function stats(d) {
  const s = state[d.day]
  const ex = d.exercises.filter((e) => s?.ex?.[e.id]).length
  const quiz = s?.quiz || 0
  const spoke = !!s?.spoke
  const exOk = ex >= Math.ceil(d.exercises.length * PASS)
  const quizOk = quiz >= Math.ceil(d.quiz.length * PASS)
  return { ex, quiz, spoke, exOk, quizOk, completed: exOk && quizOk && spoke }
}

export const currentDay = () => DAYS.find((d) => !stats(d).completed)
