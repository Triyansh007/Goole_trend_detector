# 🚀 Google Trend Detector

Simple project to detect **trending products using Google Trends**.

---

## 📦 Project Structure

```
trends-project/
├── src/        → Backend (Node.js)
├── web/        → Frontend (React + Vite)
```

---

## ⚙️ Setup

### 1️⃣ Backend (API Server)

```bash
cd trends-project
node src/index.js
```

Server will run on:

```
http://localhost:4000
```

---

### 2️⃣ Frontend (UI)

```bash
cd web
npm install
npm run dev
```

Open in browser:

```
http://localhost:5173
```

---

## 🔑 Environment Variables

Create `.env` in root:

```env
PORT=4000
SEEDS=tractor,fertilizer,drip irrigation,seed drill,pesticide,organic farming
POLL_CRON=*/10 * * * *
CACHE_TTL_MIN=60
```

---

## ⚡ Features

* 📈 Google Trends data fetch
* 🔍 Keyword expansion (related queries)
* 📊 Trend scoring system
* 🔄 Auto refresh (cron job)
* 🌐 Simple UI to view trends

---

## 🧠 How it Works

```
Seed Keywords
     ↓
Google Trends API
     ↓
Related Queries
     ↓
Trend Score
     ↓
UI Display
```

---

## 🛠 Tech Stack

* Node.js + Express
* Google Trends API
* React + Vite
* LowDB (local database)

---

## ✅ Status

✔ Backend working
✔ Frontend working
🚀 Ready for improvements (charts, alerts, AI)

---

## 🔥 Next Ideas

* Trend graphs 📊
* Exploding keyword detection 🔥
* Multi-source data (Amazon, YouTube, Reddit)

---

Made with 💻 + ☕
