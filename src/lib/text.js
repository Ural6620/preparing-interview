import { marked } from 'marked'

export const md = (s) => marked.parse(s)
export const mdInline = (s) => marked.parseInline(s)
export const plain = (s) => s.replace(/[*`]/g, '')

// Ingliz javobini solishtirish: katta harf, tinish belgisi va qisqartma (isn't = is not) farq qilmaydi.
export function normalize(s) {
  return s
    .toLowerCase()
    .replace(/[’‘`ʻʼ]/g, "'")
    .replace(/won't/g, 'will not')
    .replace(/can't/g, 'can not')
    .replace(/cannot/g, 'can not')
    .replace(/n't\b/g, ' not')
    .replace(/'m\b/g, ' am')
    .replace(/'re\b/g, ' are')
    .replace(/'ve\b/g, ' have')
    .replace(/'ll\b/g, ' will')
    .replace(/'d\b/g, ' would')
    .replace(/\b(it|he|she|that|there|what|who|where)'s\b/g, '$1 is')
    .replace(/[.,!?;:"“”]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function isCorrect(ex, value) {
  if (!value.trim()) return false
  if (ex.type === 'order') return normalize(value) === normalize(ex.words.join(' '))
  if (ex.exact) return ex.answers.includes(value.trim())
  return ex.answers.some((a) => normalize(a) === normalize(value))
}

export const solution = (ex) => (ex.type === 'order' ? ex.words.join(' ') : ex.answers[0])

// Ovoz tugaganda yakunlanadi. Ba'zi brauzerlar tugaganini aytmaydi, shuning uchun vaqt chegarasi ham bor.
export function speak(text) {
  if (!('speechSynthesis' in window)) return Promise.resolve()
  speechSynthesis.cancel()
  const clean = plain(text).replace(/___/g, ', ')
  const u = new SpeechSynthesisUtterance(clean)
  u.lang = 'en-US'
  u.rate = 0.85
  return new Promise((resolve) => {
    u.onend = u.onerror = resolve
    setTimeout(resolve, 3000 + clean.length * 120)
    speechSynthesis.speak(u)
  })
}

// Ichida belgili kod bor gapni (masalan `i <= 3`) ovoz chiqarib takrorlash noqulay
export const speakable = (s) => !/[=<>+{}()[\]%"-]/.test((s.match(/`[^`]*`/g) || []).join(''))

const NUMBERS = 'zero one two three four five six seven eight nine ten'.split(' ')
const toWords = (s) =>
  normalize(s)
    .replace(/[^a-z0-9' ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => (/^\d+$/.test(w) && NUMBERS[Number(w)]) || w)

// Kutilgan gapning qaysi so'zlari eshitilganini topadi: [{ word, ok }]
export function compareSpeech(expected, heard) {
  const shown = plain(expected).split(/\s+/).filter((w) => toWords(w).length)
  const want = shown.flatMap((w, i) => toWords(w).map((x) => ({ x, i })))
  const known = new Set(want.map((w) => w.x))
  const got = []
  // "hash map" → "hashmap": brauzer bitta so'zni ikkiga bo'lib eshitishi mumkin
  for (const w of toWords(heard)) {
    if (got.length && !known.has(w) && known.has(got.at(-1) + w)) got.push(got.pop() + w)
    else if (got.length && known.has(got.at(-1) + w) && !known.has(got.at(-1))) got.push(got.pop() + w)
    else got.push(w)
  }
  // Eng uzun umumiy ketma-ketlik: tartib ham hisobga olinadi
  const len = Array.from({ length: want.length + 1 }, () => Array.from({ length: got.length + 1 }, () => 0))
  for (let a = want.length - 1; a >= 0; a--)
    for (let b = got.length - 1; b >= 0; b--)
      len[a][b] = want[a].x === got[b] ? len[a + 1][b + 1] + 1 : Math.max(len[a + 1][b], len[a][b + 1])
  const missed = new Set()
  let b = 0
  want.forEach((w, a) => {
    while (b < got.length && got[b] !== w.x && len[a][b + 1] === len[a][b]) b++
    if (b < got.length && got[b] === w.x) b++
    else missed.add(w.i)
  })
  return shown.map((word, i) => ({ word, ok: !missed.has(i) }))
}
