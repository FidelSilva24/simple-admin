<script setup>
    import { useAuthStore } from '../stores/auth.js'
    import { useRouter } from 'vue-router'

    const auth = useAuthStore()
    const router = useRouter()

    function handleLogin() {
        auth.login('test@example.com')
        router.push('/')
    }
</script>

<template>
    <div>
        <h2>Login</h2>
        <button @click="handleLogin">Login</button>
    </div>
    
</template>