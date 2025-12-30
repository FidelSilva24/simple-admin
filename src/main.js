import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index.js'
import { createPinia, setActivePinia } from 'pinia'
import { useAuthStore } from './stores/auth.js'
import { useItemsStore } from './stores/items.js'


const app = createApp(App)
const pinia = createPinia()

setActivePinia(pinia)

const auth = useAuthStore()
auth.loadFromStorage()

const itemsStore = useItemsStore()
itemsStore.loadFromStorage()

app.use(pinia)
app.use(router)
app.mount('#app')




