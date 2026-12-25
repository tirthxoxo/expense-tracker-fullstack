# Expense Tracker — Full-Stack

## 🚀 Live Demo
https://tirthxoxo.github.io/demos/

![Expense Tracker](https://tirthxoxo.github.io/screenshots/expense-tracker.svg)

**Live demo:** https://tirthxoxo.github.io/demos/

## About
Track income and expenses with secure login, live balance, and category breakdown.

## Stack
Node.js · Express · JWT auth · bcrypt password hashing · HTML/CSS/JavaScript frontend

## Features
- Register / login with JWT (bcrypt-hashed passwords)
- Add and delete income/expense transactions per user
- Live balance, income and expense totals
- Category tagging (Food, Travel, College, Shopping, Other)
- Protected API routes — users only see their own transactions

## How to install / run
```bash
cd server
npm install
npm start
# open http://localhost:5000
```

Optional `.env` in `server/`:
```
PORT=5000
JWT_SECRET=your-secret-here
```

> Demo build uses an in-memory store so it runs with zero setup. The API structure is ready to swap in Mongoose/MongoDB models for persistent storage.

## Author
Tirth Darji — [github.com/tirthxoxo](https://github.com/tirthxoxo)

## Languages & architecture
- **JavaScript (Node/Express)** — JWT auth API + frontend
- **TypeScript** — `src/types.ts` shared Transaction/Auth/Summary types
- **SQL** — `db/schema.sql` users + transactions schema (production mapping; demo store is in-memory)
- **Python** — `analytics/analytics.py` category/balance analytics service

### Run analytics
```bash
cd analytics && python3 -m unittest test_analytics -v
python3 analytics/analytics.py transactions.json
```
