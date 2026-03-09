import { createRouter, createWebHistory } from 'vue-router'
import JwtService from '@/apis/jwt'
import HomeView from '@/views/HomeView.vue'
import Login from '@/views/Login.vue'
import Register from '@/views/Register.vue'
import Dashboard from '@/views/Dashboard.vue'
import Raises from '@/views/Raises.vue'
import Livestocks from '@/views/Livestocks.vue'
import Notes from '@/views/Notes.vue'
import Events from '@/views/Events.vue'
import Accounting from '@/views/Accounting.vue'
import SowHistory from '@/views/SowHistory.vue'
import FeedingGuides from '@/views/FeedingGuides.vue'
import FeedInventory from '@/views/FeedInventory.vue'
import Reminders from '@/views/Reminders.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/login',
      name: 'login',
      component: Login,
    },
    {
      path: '/register',
      name: 'register',
      component: Register,
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: Dashboard,
      meta: { requiresAuth: true },
    },
    {
      path: '/raises',
      name: 'raises',
      component: Raises,
      meta: { requiresAuth: true },
    },
    {
      path: '/livestocks',
      name: 'livestocks',
      component: Livestocks,
      meta: { requiresAuth: true },
    },
    {
      path: '/notes',
      name: 'notes',
      component: Notes,
      meta: { requiresAuth: true },
    },
    {
      path: '/events',
      name: 'events',
      component: Events,
      meta: { requiresAuth: true },
    },
    {
      path: '/accounting',
      name: 'accounting',
      component: Accounting,
      meta: { requiresAuth: true },
    },
    {
      path: '/sow-history',
      name: 'sow-history',
      component: SowHistory,
      meta: { requiresAuth: true },
    },
    {
      path: '/feeding-guides',
      name: 'feeding-guides',
      component: FeedingGuides,
      meta: { requiresAuth: true },
    },
    {
      path: '/feed-inventory',
      name: 'feed-inventory',
      component: FeedInventory,
      meta: { requiresAuth: true },
    },
    {
      path: '/reminders',
      name: 'reminders',
      component: Reminders,
      meta: { requiresAuth: true },
    },
  ],
})

router.beforeEach((to) => {
  const hasToken = !!JwtService.getToken()

  if ((to.name === 'login' || to.name === 'register') && hasToken) {
    return { name: 'dashboard' }
  }

  if (to.meta.requiresAuth && !hasToken) {
    return { name: 'login' }
  }

  return true
})

export default router
