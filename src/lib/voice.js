import { onBeforeUnmount, ref } from 'vue'

const SR = window.SpeechRecognition || window.webkitSpeechRecognition
// Brauzer nutqni matnga aylantira oladimi. Xizmat ishlamasa, yozib olishga o'tamiz.
export const canRecognize = ref(!!SR)

const MIC_ERROR = "Mikrofon ochilmadi. Brauzerda mikrofonga ruxsat bering."

export function useRecognizer() {
  const listening = ref(false)
  const heard = ref('')
  const error = ref('')
  let rec = null

  // Gap tugaguncha yoki stop() gacha tinglaydi, eshitilgan matnni qaytaradi
  function listen() {
    heard.value = ''
    error.value = ''
    window.speechSynthesis?.cancel()
    return new Promise((resolve) => {
      const me = (rec = new SR())
      rec.lang = 'en-US'
      rec.interimResults = true
      // Yangi tinglash boshlangan bo'lsa, eskisining kechikkan natijasi hisobga olinmaydi
      rec.onresult = (e) => {
        if (rec === me) heard.value = Array.from(e.results, (r) => r[0].transcript).join(' ').trim()
      }
      rec.onerror = (e) => {
        if (e.error === 'not-allowed' || e.error === 'audio-capture') error.value = MIC_ERROR
        if (e.error === 'network' || e.error === 'service-not-allowed' || e.error === 'language-not-supported') {
          canRecognize.value = false
        }
      }
      rec.onend = () => {
        if (rec !== me) return resolve('')
        listening.value = false
        resolve(heard.value)
      }
      listening.value = true
      rec.start()
    })
  }
  const stop = () => listening.value && rec.stop()
  onBeforeUnmount(() => listening.value && rec.abort())
  return { listening, heard, error, listen, stop }
}

export function useRecorder() {
  const recording = ref(false)
  const url = ref('')
  const error = ref('')
  let rec = null
  let done = null
  let gone = false
  const stopTracks = (stream) => stream.getTracks().forEach((t) => t.stop())

  function clear() {
    if (url.value) URL.revokeObjectURL(url.value)
    url.value = ''
  }
  async function start() {
    error.value = ''
    window.speechSynthesis?.cancel()
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (gone) {
        stopTracks(stream)
        return false
      }
      clear()
      const parts = []
      rec = new MediaRecorder(stream)
      rec.ondataavailable = (e) => parts.push(e.data)
      done = new Promise((resolve) => {
        rec.onstop = () => {
          stopTracks(stream)
          recording.value = false
          const blob = new Blob(parts, { type: rec.mimeType })
          if (!gone) url.value = URL.createObjectURL(blob)
          resolve(blob)
        }
      })
      rec.start()
      recording.value = true
      return true
    } catch {
      error.value = MIC_ERROR
      return false
    }
  }
  function stop() {
    if (rec?.state === 'recording') rec.stop()
    return done
  }
  const toggle = () => (recording.value ? stop() : start())
  onBeforeUnmount(() => {
    gone = true
    stop()
    clear()
  })
  return { recording, url, error, start, stop, toggle }
}
