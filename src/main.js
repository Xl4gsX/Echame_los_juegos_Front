import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import Home from './views/Home.vue'
import GameDetail from './views/GameDetail.vue'
import Cart from './views/Cart.vue'
import Receipt from './views/Receipt.vue'
import Account from './views/Account.vue'
import Seller from './views/Seller.vue'
import { isLoggedIn, currentUser } from './store/auth.js'
import Admin from './views/Admin.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/game/:id', component: GameDetail },
  { path: '/cart', component: Cart },
  { path: '/receipt', component: Receipt, meta: { requiresAuth: true } },
  { path: '/account', component: Account, meta: { requiresAuth: true } },
  { path: '/seller', component: Seller, meta: { requiresAuth: true, requiresSeller: true } },
  { path: '/admin', component: Admin, meta: { requiresAuth: true, requiresAdmin: true } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !isLoggedIn.value) {
    alert('Debes iniciar sesión.');
    next('/');
  } else if (to.meta.requiresAdmin && currentUser.value?.rol !== 'admin') {
    alert('No tienes permisos de administrador.');
    next('/');
  } else if (to.meta.requiresSeller && currentUser.value?.rol !== 'vendedor' && currentUser.value?.rol !== 'admin') {
    alert('No tienes permisos de vendedor.');
    next('/');
  } else {
    next();
  }
})

const app = createApp(App)
app.use(router)
app.mount('#app')