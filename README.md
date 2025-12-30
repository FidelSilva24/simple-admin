# SimpleAdmin

Single Page Application built with **Vue 3** that implements authentication, full CRUD functionality, and a decoupled architecture using global state management and a service layer.

The goal of this project is to demonstrate **application structure**, **state management**, **persistence**, and **real-world frontend flow**, beyond isolated components or tutorials.

---

## 🧠 Design Decisions

- **Vue 3 + Composition API**  
  Chosen for a modern, explicit, and scalable development approach.

- **Pinia for global state management**  
  Centralizes authentication and shared data, avoiding prop drilling and duplicated state.

- **Service Layer**  
  Stores are decoupled from the data source.  
  Services encapsulate persistence logic (currently simulated as an API).

- **Asynchronous API simulation**  
  Latency and error handling are simulated to reflect real production behavior.

- **localStorage persistence**  
  State rehydration on application startup.

---

## ✨ Features

### 🔐 Authentication
- Login / Logout
- Session persistence
- Route protection using guards

### 📦 Items (CRUD)
- Create items
- List items
- Update items
- Delete items
- Persistent data storage
- UI states:
  - loading
  - error
  - empty state

---

## 🏗️ Architecture

src/
├─ views/ # Screens (Login, Dashboard, Items)
├─ stores/ # Global state (Pinia)
├─ services/ # Data access layer (simulated API)
├─ router/ # Routes and guards
└─ main.js # App initialization and state rehydration


Data flow:

View → Store → Service → (localStorage / simulated API)


---

## 🚀 Tech Stack

- Vue 3
- Vite
- Pinia
- Vue Router
- JavaScript (ES Modules)

---

## ▶️ Running the Project

```bash
npm install
npm run dev

Then open your browser at:
http://localhost:5173

Possible Extensions

Connect a real backend (REST / GraphQL)

Role-based access (admin / user)

Unit tests for services and stores

CI/CD pipeline

AWS deployment (S3 + CloudFront + API Gateway + Lambda)

👤 Author

Project developed as practice focused on frontend architecture and real application flow.