<script setup>
import { account, login, logout } from '@/lib/account.js'
</script>

<template>
  <header class="top">
    <RouterLink to="/" class="logo">English <span>×</span> Java</RouterLink>
    <div v-if="account.user" class="who">
      <img v-if="account.user.photo" :src="account.user.photo" alt="" referrerpolicy="no-referrer" />
      <span class="name small">{{ account.user.name }}</span>
      <button class="link small" @click="logout">Chiqish</button>
    </div>
    <button v-else-if="account.available" class="btn small" :disabled="account.busy" @click="login">Google bilan kirish</button>
  </header>
  <main class="page">
    <p v-if="account.error" class="bad" role="alert">{{ account.error }}</p>
    <p v-if="account.loading" class="muted" role="status">Progress yuklanmoqda…</p>
    <RouterView v-else />
  </main>
</template>
