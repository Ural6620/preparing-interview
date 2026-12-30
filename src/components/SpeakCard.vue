<script setup>
import { onBeforeUnmount, ref } from 'vue'
import { speak } from '@/lib/text.js'
import { setSpoke } from '@/lib/progress.js'

const props = defineProps({ item: Object, day: Number, spoke: Boolean })
const showTemplate = ref(true)
const recording = ref(false)
const url = ref('')
const error = ref('')
let rec = null
let gone = false

const stopTracks = (stream) => stream.getTracks().forEach((t) => t.stop())

async function toggle() {
  if (recording.value) return rec.stop()
  error.value = ''
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    if (gone) return stopTracks(stream)
    const parts = []
    rec = new MediaRecorder(stream)
    rec.ondataavailable = (e) => parts.push(e.data)
    rec.onstop = () => {
      stopTracks(stream)
      recording.value = false
      if (gone) return
      if (url.value) URL.revokeObjectURL(url.value)
      url.value = URL.createObjectURL(new Blob(parts, { type: rec.mimeType }))
    }
    rec.start()
    recording.value = true
  } catch {
    error.value = "Mikrofon ochilmadi. Brauzerda ruxsat bering yoki yozmasdan, ovoz chiqarib ayting."
  }
}
onBeforeUnmount(() => {
  gone = true
  if (recording.value) rec.stop()
  if (url.value) URL.revokeObjectURL(url.value)
})
</script>

<template>
  <section class="card">
    <h2>Suhbat savoli</h2>
    <p class="sentence" lang="en">{{ item.question }} <button class="icon" aria-label="Savolni tinglash" @click="speak(item.question)">🔊</button></p>
    <p class="muted">{{ item.uz }}</p>
    <p v-if="showTemplate" class="template" lang="en">{{ item.template }}</p>
    <p class="muted">{{ item.tip }}</p>
    <p>Avval namunaga qarab 2 marta ayting, keyin uni yashirib, yozib oling.</p>
    <div class="actions">
      <button class="btn" @click="showTemplate = !showTemplate">{{ showTemplate ? 'Namunani yashirish' : "Namunani ko'rsatish" }}</button>
      <button class="btn" :class="{ rec: recording }" @click="toggle">{{ recording ? "■ To'xtatish" : '● Yozib olish' }}</button>
    </div>
    <audio v-if="url" :src="url" controls></audio>
    <p v-if="error" class="bad" role="alert">{{ error }}</p>
    <label class="option"><input type="checkbox" :checked="spoke" @change="setSpoke(props.day, $event.target.checked)" /> Namunaga qaramasdan ayta oldim</label>
  </section>
</template>
