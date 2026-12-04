import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import CatalogoView from '../views/CatalogoView.vue'

const routes = [
  { path: '/', redirect: '/catalogo' },
  { path: '/login', name: 'login', component: LoginView },
  {
    path: '/catalogo',
    name: 'catalogo',
    component: CatalogoView,
    meta: { requerLogin: true }
  },
  { path: '/:pathMatch(.*)*', redirect: '/catalogo' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Bloqueia rotas protegidas para quem não fez login
router.beforeEach((to) => {
  const logado = localStorage.getItem('usuarioLogado')

  if (to.meta.requerLogin && !logado) {
    return { name: 'login' }
  }

  // Quem já está logado não precisa ver a tela de login de novo
  if (to.name === 'login' && logado) {
    return { name: 'catalogo' }
  }
})

export default router
