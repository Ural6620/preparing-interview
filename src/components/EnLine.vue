<script setup>
import { mdInline, speak } from '@/lib/text.js'
defineProps({ line: Object, showUz: Boolean })
</script>

<template>
  <div class="en-line">
    <button class="icon" aria-label="Tinglash" title="Tinglash" @click="speak(line.en)">🔊</button>
    <div>
      <p lang="en" v-html="mdInline(line.en)"></p>
      <p v-if="showUz" class="muted small" v-html="mdInline(line.uz)"></p>
    </div>
  </div>
</template>
