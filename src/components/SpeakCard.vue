<script setup>
import { ref } from 'vue'
import { speak } from '@/lib/text.js'
import { setSpoke } from '@/lib/progress.js'
import { useRecorder } from '@/lib/voice.js'
import FollowUp from './FollowUp.vue'

const props = defineProps({ item: Object, follow: Array, day: Number, spoke: Boolean })
const showTemplate = ref(true)
const { recording, url, error, toggle } = useRecorder()
</script>

<template>
  <section class="card">
    <h2>3. Suhbat savoli</h2>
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

    <template v-if="follow">
      <p>Interview'da suhbat shu yerda tugamaydi. Savolni eshiting va darrov javob bering.</p>
      <FollowUp v-for="(f, k) in follow" :key="f.q" :item="f" :index="k" />
    </template>
  </section>
</template>
