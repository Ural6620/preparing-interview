import { createApp } from 'vue'
import App from './App.vue'
import router from './router.js'
import { initAccount } from './lib/account.js'
import './main.css'

createApp(App).use(router).mount('#app')
initAccount()
