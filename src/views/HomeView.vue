<script setup>
import { computed } from 'vue'
import { DAYS } from '@/content/days/index.js'
import { account, login } from '@/lib/account.js'
import { currentDay, isSpoken, stats } from '@/lib/progress.js'

const next = computed(currentDay)
const done = computed(() => DAYS.filter((d) => stats(d).completed).length)
</script>

<template>
  <section class="card hero">
    <p class="muted">{{ done }} / {{ DAYS.length }} dars tugadi</p>
    <template v-if="next">
      <h1>{{ next.day }}-kun. {{ next.english }}</h1>
      <p>Java mavzusi: {{ next.java }}</p>
      <RouterLink :to="`/day/${next.day}`" class="btn primary">Darsni ochish</RouterLink>
    </template>
    <h1 v-else>Barcha darslar tugadi. Keyingi darslarni yozish vaqti keldi.</h1>
  </section>

  <section v-if="account.available && !account.user" class="card">
    <p>Hozir progress faqat shu brauzerda saqlanadi. Akkauntga kirsangiz, u telefon va kompyuterda bir xil bo'ladi. Shu paytgacha qilgan mashqlaringiz ham qo'shiladi.</p>
    <button class="btn" :disabled="account.busy" @click="login">Google bilan kirish</button>
  </section>

  <template v-for="d in DAYS" :key="d.day">
  <RouterLink :to="`/day/${d.day}`" class="card row">
    <span class="num" :class="{ ok: stats(d).completed }">{{ stats(d).completed ? '✓' : d.day }}</span>
    <span class="grow">
      <b>{{ d.english }}</b>
      <span class="muted block">Java: {{ d.java }}</span>
    </span>
    <span class="muted small">{{ stats(d).ex }}/{{ d.exercises.length }} mashq</span>
  </RouterLink>
  <RouterLink v-if="d.day % 5 === 0" :to="`/interview/${d.day}`" class="card row">
    <span class="num" :class="{ ok: isSpoken(`i${d.day}`) }">{{ isSpoken(`i${d.day}`) ? '✓' : '🎙' }}</span>
    <span class="grow">
      <b>Mini interview</b>
      <span class="muted block">1–{{ d.day }}-kun savollari, 5 daqiqa</span>
    </span>
  </RouterLink>
  </template>
</template>
