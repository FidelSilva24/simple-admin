const STORAGE_KEY = 'items'
const FAKE_DELAY = 800 //MS
const FAIL_RATE = 0

function shouldFail() {
    return Math.random() < FAIL_RATE
}

export function fetchItems() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail()){
                reject(new Error('Error al cargar items'))
                return
            }
            const data = localStorage.getItem(STORAGE_KEY)
            resolve(data ? JSON.parse(data) : [])
            
        }, FAKE_DELAY);
    })
    
}

export function saveItems(items) {
    return new Promise ((resolve) => {
        setTimeout(() => {
            if (shouldFail()){
                reject(new Error('Error al guardar items'))
                return
            }
            localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(items)
        )
        resolve()
            
        }, FAKE_DELAY);
    })
    
}