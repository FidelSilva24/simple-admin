import { defineStore } from 'pinia'
import { fetchItems, saveItems } from '../services/itemsService.js'

export const useItemsStore = defineStore('items', {
    state: () => ({
        items: [],
        loading: false,
        error: null
    }),

    actions: {

        async loadFromStorage() {
            this.loading = true
            this.error = null

            try {
                this.items = await fetchItems()
            } catch (err) {
                this.error = err.message
            } finally {
                this.loading = false
            }
        },


        async addItem(name) {
            this.error = null
            try {
                this.items.push({
                id: Date.now(),
                name
            })
            await saveItems(this.items)
            } catch (err) {
                this.error = err.message
            }

            
            
        },

        async removeItem(id) {
            this.items = this.items.filter(item => item.id !== id)
            await saveItems(this.items)

        },

        async updateItem(id, newName) {
            const item = this.items.find(i => i.id === id)
            if (!item) return
            item.name = newName
            await saveItems(this.items)

        }
    }
})