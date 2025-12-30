<script setup>
import { ref } from 'vue'
import { useItemsStore } from '../stores/items.js'

const itemsStore = useItemsStore()
const newItem = ref('')
const editingId = ref(null)
const editValue = ref('')

function add() {
    if (!newItem.value.trim()) return
    itemsStore.addItem(newItem.value)
    newItem.value = ''
}

function remove(id) {
    itemsStore.removeItem(id)
}

function startEdit(item) {
    editingId.value = item.id
    editValue.value = item.name
}

function saveEdit(id) {
    if (!editValue.value.trim()) return

    itemsStore.updateItem(id, editValue.value)
    editingId.value = null
    editValue.value = ''
}

function cancelEdit() {
    editingId.value = null
    editValue.value = ''
}
</script>

<template>
    <div>
        <p v-if="itemsStore.error" style="color: red">
            {{ itemsStore.error }}
        </p>

        <h2>Items</h2>

        <input v-model="newItem" placeholder="Nuevo Item"
        :disabled="itemsStore.loading" 
        />
        <button @click="add()"
        :diabled="itemsStore.loading"
        >Agregar</button>

        <p v-if="itemsStore.loading">Cargando items</p>

        <p v-if="!itemsStore.loading && itemsStore.items.length === 0">
            No hay items todavia
        </p>

        <ul v-else>
            <li v-for="item in itemsStore.items" :key="item.id">
                <template v-if="editingId === item.id">
                    <input v-model="editValue" />
                    <button @click="saveEdit(item.id)">Guardar</button>
                    <button @click="cancelEdit">Cancelar</button>
                </template>

                <template v-else>
                    {{ item.name }}
                    <button @click="startEdit(item)">Editar</button>
                    <button @click="remove(item.id)">X</button>
                </template>
            </li>

        </ul>

    </div>
</template>