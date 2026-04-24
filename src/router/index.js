import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/user/Login.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    component: () => import('@/layouts/UserLayout.vue'),
    meta: { requiresAuth: false },
    children: [
      { path: '', name: 'Home', component: () => import('@/views/user/Home.vue') },
      { path: 'hospitals', name: 'Hospitals', component: () => import('@/views/user/Hospitals.vue') },
      { path: 'hospital/:id', name: 'HospitalDetail', component: () => import('@/views/user/HospitalDetail.vue') },
      { path: 'services', name: 'Services', component: () => import('@/views/user/Services.vue') },
      { path: 'companions', name: 'Companions', component: () => import('@/views/user/Companions.vue') },
      { path: 'ai-chat', name: 'AIChat', component: () => import('@/views/user/AIChat.vue') },
      { path: 'booking/:companionId?', name: 'Booking', component: () => import('@/views/user/Booking.vue'), meta: { requiresAuth: true } },
      { path: 'payment/:orderId', name: 'Payment', component: () => import('@/views/user/Payment.vue'), meta: { requiresAuth: true } },
      { path: 'orders', name: 'Orders', component: () => import('@/views/user/Orders.vue'), meta: { requiresAuth: true } },
      { path: 'order/:id', name: 'OrderDetail', component: () => import('@/views/user/OrderDetail.vue'), meta: { requiresAuth: true } },
      { path: 'user/profile', name: 'UserProfile', component: () => import('@/views/user/Profile.vue'), meta: { requiresAuth: true } }
    ]
  },
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAdmin: true },
    children: [
      { path: '', name: 'Dashboard', component: () => import('@/views/admin/Dashboard.vue') },
      { path: 'orders', name: 'AdminOrders', component: () => import('@/views/admin/Orders.vue') },
      { path: 'companions', name: 'AdminCompanions', component: () => import('@/views/admin/Companions.vue') },
      { path: 'users', name: 'AdminUsers', component: () => import('@/views/admin/Users.vue') },
      { path: 'hospitals', name: 'AdminHospitals', component: () => import('@/views/admin/Hospitals.vue') },
      { path: 'services', name: 'AdminServices', component: () => import('@/views/admin/Services.vue') },
      { path: 'statistics', name: 'AdminStatistics', component: () => import('@/views/admin/Statistics.vue') },
      { path: 'settings', name: 'AdminSettings', component: () => import('@/views/admin/Settings.vue') }
    ]
  },
  {
    path: '/admin/login',
    name: 'AdminLogin',
    component: () => import('@/views/admin/Login.vue'),
    meta: { requiresAuth: false }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()

  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next({
      path: '/login',
      query: { redirect: to.fullPath }
    })
  } else if (to.meta.requiresAdmin) {
    const adminToken = localStorage.getItem('adminToken')
    if (!adminToken) {
      next('/admin/login')
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router