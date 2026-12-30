import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import DayView from './views/DayView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/day/:n', component: DayView },
    { path: '/:rest(.*)*', redirect: '/' },
  ],
  scrollBehavior: (to, from) => (to.path === from.path ? undefined : { top: 0 }),
})
