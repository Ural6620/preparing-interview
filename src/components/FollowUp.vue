<script setup>
import { ref } from 'vue'
import { speak } from '@/lib/text.js'
import { useRecorder } from '@/lib/voice.js'

defineProps({ item: Object, index: Number })
const asked = ref(false)
const showText = ref(false)
const { recording, url, error, toggle } = useRecorder()

function ask(q) {
  asked.value = true
  speak(q)
}
</script>

<template>
  <div class="follow">
    <h3>{{ index + 1 }}-qo'shimcha savol</h3>
    <div class="actions">
      <button class="btn" :disabled="recording" @click="ask(item.q)">🔊 {{ asked ? 'Yana eshitish' : 'Savolni eshitish' }}</button>
      <button v-if="asked" class="btn" :class="{ rec: recording }" @click="toggle">{{ recording ? "■ To'xtatish" : '● Javob berish' }}</button>
      <button v-if="asked" class="link" @click="showText = !showText">{{ showText ? 'Matnni yashirish' : 'Tushunmadim, matnni ko\'rsat' }}</button>
    </div>
    <template v-if="showText">
      <p class="sentence" lang="en">{{ item.q }}</p>
      <p class="muted">{{ item.uz }}</p>
      <p>Shunday boshlang: <span lang="en"><b>{{ item.start }}</b></span></p>
    </template>
    <audio v-if="url" :src="url" controls></audio>
    <p v-if="error" class="bad" role="alert">{{ error }}</p>
  </div>
</template>
