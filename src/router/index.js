import { createRouter, createWebHistory } from "vue-router";
import LoginView from '../views/LoginView.vue'
import EmployeView from '../views/EmployeView.vue'
import BilanView from '../views/BilanView.vue'

const routes = [
 { path: '/', redirect: '/login' },,
  { path: '/login', component: LoginView },
  {
    path: '/employes',
    component: EmployeView,
    meta: { requiresAuth: true }
  },
  {
    path: '/bilan',
    component: BilanView,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !localStorage.getItem('auth')) {
    return '/login'
  }
})


export default router
        
