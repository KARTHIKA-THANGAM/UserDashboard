# User Dashboard Fullstack Project

This project combines a **React frontend** with a **Node.js + Express + SQLite backend**.

## Structure
- `user-dashboard-react/` → React frontend (User Dashboard app)
- `user-management-api/` → Node.js backend (REST API for users)

## Setup Instructions

### Backend (API)
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd user-management-api
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run in development mode:
   ```bash
   npm run dev
   ```
   The server will start on **http://localhost:4000**.

4. (Optional) Seed database with sample users:
   ```bash
   node src/seed.js
   ```

---

### Frontend (React Dashboard)
1. Open another terminal and navigate to the frontend folder:
   ```bash
   cd user-dashboard-react
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the app:
   ```bash
   npm start
   ```
   The React app will run on **http://localhost:3000**.

---

### Connecting Frontend & Backend
- The frontend is configured to fetch users from the backend at `http://localhost:4000/api/users`.
- Make sure the backend is running before opening the React app.

---

## Example Workflow
1. Start the backend (`npm run dev` in `user-management-api`).
2. Seed the database (`node src/seed.js`).
3. Start the frontend (`npm start` in `user-dashboard-react`).
4. Open **http://localhost:3000** in the browser.
5. You should see the user dashboard with data from the backend.

---

## Notes
- Environment variables for the backend are defined in `.env.example`. Copy to `.env` if needed.
- The frontend currently runs independently and communicates with the backend via REST API.
- Both apps can be deployed separately or containerized together using Docker (not included here).
