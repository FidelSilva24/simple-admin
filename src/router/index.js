import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import ItemView from '../views/ItemsView.vue'

const routes = [
    //ruta standar 
    {
        path: '/login',
        name: 'login',
        component: LoginView
    },
    //rutas protegidas con guard
    {
        path: '/',
        name: 'dashboard',
        component: DashboardView,
        meta: { requiresAuth: true}
    },
    {
        path: '/items',
        name: 'items',
        component: ItemView,
        meta: { requiresAuth: true}
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})
router.beforeEach((to) => {
    const auth = useAuthStore()

    if (to.meta.requiresAuth && !auth.isAuthenticated) {
        return '/login'
    }
})

export default router