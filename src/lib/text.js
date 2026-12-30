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

export function speak(text) {
  if (!('speechSynthesis' in window)) return
  speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(plain(text).replace(/___/g, ', '))
  u.lang = 'en-US'
  u.rate = 0.85
  speechSynthesis.speak(u)
}
