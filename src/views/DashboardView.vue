<script setup>
    import { useAuthStore } from '../stores/auth.js'
    import { useRouter } from 'vue-router'
    

    const auth = useAuthStore()
    const router = useRouter()

    function handleLogout() {
        auth.logout()
        router.push('/login')
    }

</script>

<template>
    <div>
        <h2>Dashboard</h2>
        <p v-if="auth.isAuthenticated">
            Usuario: {{ auth.user.email }}
        </p>
        <button @click="handleLogout"> Logout </button>
    </div>
    
</template>