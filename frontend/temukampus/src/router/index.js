
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import DetailView from '../views/DetailView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/detail/:id',
      name: 'detail',
      component: DetailView,
    },
    {
      path: '/form',
      name: 'form',
      component: () => import('../views/FormLaporan.vue'),
    },
    {
      path: '/laporan/saya',
      name: 'laporan-saya',
      component: () => import('../views/LaporanSaya.vue'),
    }
  ],
})

export default router
