# PMx Directory

> Prediction Markets × AI Agents — the definitive directory.

## Stack

- **MongoDB Atlas** — database
- **Express** — REST API
- **React** (CRA) + **Tailwind CSS** — frontend
- **Node.js** — runtime

---

## Project Structure

```
pmx-directory/
├── server/
│   ├── models/
│   │   └── Entry.js         # Mongoose model
│   ├── routes/
│   │   └── entries.js       # CRUD API routes
│   ├── server.js            # Express entry point
│   ├── .env.example         # Copy to .env and fill in
│   └── package.json
│
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── EntryCard.jsx
│   │   │   └── DirectoryPage.jsx
│   │   ├── pages/
│   │   │   ├── PredictionMarkets.jsx
│   │   │   ├── AIAgents.jsx
│   │   │   ├── PMBuilders.jsx
│   │   │   ├── AIBuilders.jsx
│   │   │   └── Admin.jsx
│   │   ├── App.jsx
│   │   ├── index.js
│   │   └── index.css
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
└── README.md
```

---

## Setup (< 10 minutes)

### 1. MongoDB Atlas

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas) → create free cluster
2. Create a DB user and whitelist your IP (or `0.0.0.0/0` for dev)
3. Click **Connect → Drivers** and copy your connection string

### 2. Backend

```bash
cd server
cp .env.example .env
# Paste your MongoDB URI into .env
npm install
npm run dev
# Server runs on http://localhost:5000
```

### 3. Frontend

```bash
cd client
npm install
npm start
# React app runs on http://localhost:3000
```

The client `package.json` has `"proxy": "http://localhost:5000"` so API calls work out of the box.

---

## Usage

| URL | Page |
|-----|------|
| `localhost:3000/` | Prediction Markets |
| `localhost:3000/ai-agents` | AI Agents |
| `localhost:3000/pm-builders` | PM Builders |
| `localhost:3000/ai-builders` | AI Builders |
| `localhost:3000/admin` | Add Entry (no auth, private) |

---

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/entries` | All entries |
| GET | `/api/entries?type=pm` | Filter by type |
| GET | `/api/entries/:id` | Single entry |
| POST | `/api/entries` | Create entry |
| PUT | `/api/entries/:id` | Update entry |
| DELETE | `/api/entries/:id` | Delete entry |

### Entry types

- `pm` — Prediction Market
- `agent` — AI Agent
- `pm_builder` — PM Builder
- `ai_builder` — AI Builder

### POST body example

```json
{
  "name": "Polymarket",
  "website": "https://polymarket.com",
  "logo": "https://polymarket.com/logo.png",
  "xProfile": "https://x.com/Polymarket",
  "linkedin": "",
  "telegram": "",
  "description": "The world's largest prediction market platform.",
  "type": "pm"
}
```

---

## Deployment (later)

- **Backend**: Railway, Render, or Fly.io — point `MONGODB_URI` env var
- **Frontend**: Vercel or Netlify — set `REACT_APP_API_URL` and update fetch calls

---

Built for speed. v1. Ship it.
