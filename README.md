# Expense Tracker Application

A full-stack Expense Tracker application built with **React**, **Redux Toolkit**, **Tailwind CSS**, and **Node.js/Express + MongoDB Atlas**.

---

## Features
- Add, update, and delete income/expense transactions
- Filter by type, category, and date
- Pie chart visualization of income vs expenses
- Scrollable transaction table (scroll appears after 5+ transactions)
- Highlight new entries with lightgreen backgroud color

---

## Setup Instructions

### Backend
1. Navigate to the backend folder:
cd backend

2. Install dependencies:
npm install

3. Create a .env file
MONGO_URI=your_mongodb_connection_string
PORT=5000

4. Run backend:
npm run dev

### Frontend
1. Navigate to the frontend folder:
cd frontend

2. Install dependencies:
npm install

3. Create .env file:
VITE_API_URL=http://localhost:5000/api

4. Run frontend:
npm run dev