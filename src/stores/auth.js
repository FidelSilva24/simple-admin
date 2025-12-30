import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null,
        isAuthenticated: false
    }),

    actions: {
        login(email) {
            this.user = { email }
            this.isAuthenticated = true

            localStorage.setItem(
                'auth',
                JSON.stringify({
                    user: this.user,
                    isAuthenticated: true
                })
            )
        },

        logout() {
            this.user = null
            this.isAuthenticated = false
            localStorage.removeItem('auth')
        },

        loadFromStorage() {
            const data = localStorage.getItem('auth')
            if (!data) {
                this.user = null
                this.isAuthenticated = false
                return
            }
                const parsed = JSON.parse(data)
                this.user = parsed.user
                this.isAuthenticated = parsed.isAuthenticated
            
        }
    }
})