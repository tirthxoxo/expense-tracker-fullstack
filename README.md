# Expense Tracker — Full-Stack

## 🚀 Live Demo
https://muse.ai/s/tier-1-project-demos-sxh71jo6xcxcxu2/BqsiNpBqGJFPkZk4KbYWvKBmb8wBEoME25kMYW37qk8

![Expense Tracker](docs/screenshot.svg)

**Live demo:** https://muse.ai/s/tier-1-project-demos-sxh71jo6xcxcxu2/BqsiNpBqGJFPkZk4KbYWvKBmb8wBEoME25kMYW37qk8

Track income and expenses with secure login, live balance, and category breakdown.

## Stack
Node.js · Express · JWT auth · bcrypt password hashing · HTML/CSS/JavaScript frontend

## Features
- Register / login with JWT (bcrypt-hashed passwords)
- Add and delete income/expense transactions per user
- Live balance, income and expense totals
- Category tagging (Food, Travel, College, Shopping, Other)
- Protected API routes — users only see their own transactions

## Run locally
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
