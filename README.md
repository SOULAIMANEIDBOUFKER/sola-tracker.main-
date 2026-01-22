# sola-tracker — Personal Finance Manager (MERN)

**sola-tracker** is a modern personal finance manager built with the MERN stack.  
It helps you track **income & expenses**, manage **budgets**, and visualize insights through a clean dashboard.  
The project includes **authentication**, **protected routes**, and **internationalization (EN/DE)** — designed to demonstrate real-world full-stack skills for a developer portfolio and Ausbildung applications in Germany.

---

## ✨ Features

### Core
- ✅ User authentication (Register / Login / Logout)
- ✅ Protected routes (only authenticated users can access the app)
- ✅ Transactions management (Income / Expense)
- ✅ Budgets management (create, update, delete)
- ✅ Dashboard insights (balance, income, expenses, savings rate)
- ✅ Charts (Income vs Expenses, Category distribution)
- ✅ Search + filters (Transactions)

### UX 
- ✅ Professional dashboard UI/UX (modern layout, responsive)
- ✅ EN/DE language switch (i18n)
- ✅ Loading states + empty states
- ✅ Export transactions to CSV (if enabled)

---

## 🧱 Tech Stack

**Frontend**
- React (Vite)
- Tailwind CSS
- React Router
- i18next (internationalization)
- Recharts (charts)
- Axios

**Backend**
- Node.js + Express
- MongoDB (Mongoose)
- JWT / Cookie-based auth (depending on implementation)
- Middleware for route protection

---

## 📂 Project Structure

/client # React frontend (Vite)
/server # Express backend

yaml
Copy code

---

## 🌍 Internationalization (i18n)

Supported languages:
- 🇬🇧 English
- 🇩🇪 German

Translation files:
- `client/src/locales/en.json`
- `client/src/locales/de.json`

---

## ⚙️ Environment Variables

### Client (`client/.env`)
Create `client/.env`:

```env
VITE_BACKEND_URL=http://localhost:5000
✅ Important: do not commit .env files. Use .env.example files instead.

Server (server/.env)
Create server/.env (example):

env
Copy code
PORT=5000
MONGO_URI=YOUR_MONGODB_URI
JWT_SECRET=YOUR_JWT_SECRET
CLIENT_URL=http://localhost:5173
🚀 Local Development
1) Clone the repository
bash
Copy code
git clone <YOUR_REPO_URL>
cd sola-tracker
2) Install dependencies
Backend

bash
Copy code
cd server
npm install
Frontend

bash
Copy code
cd ../client
npm install
3) Run the project
Start backend

bash
Copy code
cd server
npm run dev
Start frontend

bash
Copy code
cd ../client
npm run dev
Frontend:

http://localhost:5173

Backend:

http://localhost:5000

🧪 Useful Scripts
Frontend

bash
Copy code
npm run dev
npm run build
npm run preview
Backend

bash
Copy code
npm run dev
npm start
🗺️ Roadmap (Next Improvements)
Recurring transactions (weekly/monthly)

CSV import

PDF export


More analytics (Top categories, monthly comparison)



🇩🇪 Deutsch — sola-tracker (MERN Finanz-Tracker)
sola-tracker ist ein modernes Finanz-Tracking-Projekt (MERN Stack).
Es hilft dabei, Einnahmen und Ausgaben zu verwalten, Budgets zu planen und Daten in einem übersichtlichen Dashboard zu visualisieren.
Das Projekt enthält Authentifizierung, geschützte Routen und Internationalisierung (EN/DE) — ideal als Portfolio-Projekt für Bewerbungen auf eine Ausbildung (Fachinformatiker Anwendungsentwicklung) in Deutschland.

✨ Funktionen
Kernfunktionen
✅ Authentifizierung (Registrieren / Login / Logout)

✅ Geschützte Routen (nur für eingeloggte Nutzer)

✅ Transaktionen (Einnahmen / Ausgaben)

✅ Budget-Verwaltung (Erstellen, Bearbeiten, Löschen)

✅ Dashboard (Kontostand, Einnahmen, Ausgaben, Sparquote)

✅ Diagramme (Einnahmen vs. Ausgaben, Kategorienverteilung)

✅ Suche + Filter (Transaktionen)

UX 
✅ Professionelles UI/UX (responsive Dashboard)

✅ Sprachwechsel EN/DE (i18n)

✅ Loading- & Empty-States

✅ CSV Export (falls aktiviert)

🧱 Tech Stack
Frontend: React (Vite), Tailwind CSS, React Router, i18next, Recharts, Axios
Backend: Node.js, Express, MongoDB (Mongoose), JWT/Cookies, Auth Middleware

⚙️ Umgebungsvariablen
Client (client/.env)
env
Copy code
VITE_BACKEND_URL=http://localhost:5000
Server (server/.env) Beispiel
env
Copy code
PORT=5000
MONGO_URI=YOUR_MONGODB_URI
JWT_SECRET=YOUR_JWT_SECRET
CLIENT_URL=http://localhost:5173
🚀 Lokales Starten
bash
Copy code
git clone <DEIN_REPO_LINK>
cd sola-tracker
Backend

bash
Copy code
cd server
npm install
npm run dev
Frontend

bash
Copy code
cd ../client
npm install
npm run dev
Frontend: http://localhost:5173
Backend: http://localhost:5000

🗺️ Roadmap
Wiederkehrende Transaktionen (wöchentlich/monatlich)

CSV Import

PDF Export


Mehr Analytics (Top Kategorien, Monatsvergleich)

👤 Autor
Soulaimane
Full-Stack MERN Developer — Portfolio Projekt für Ausbildung in Deutschland