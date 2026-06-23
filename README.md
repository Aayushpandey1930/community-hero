# Community Hero — AI-Powered Civic Problem Solver

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?logo=next.js" />
  <img src="https://img.shields.io/badge/Gemini-1.5_Flash-blue?logo=google" />
  <img src="https://img.shields.io/badge/TypeScript-5-blue?logo=typescript" />
  <img src="https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss" />
  <img src="https://img.shields.io/badge/Leaflet-Map-green?logo=leaflet" />
</p>

> **AI-powered citizen-government collaboration platform** where citizens report civic issues, Gemini AI analyzes and categorizes them, community verifies, and authorities act — all in real time.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🤖 **Gemini Vision AI** | Upload a photo — AI auto-detects issue type, severity, description & department |
| 🗺️ **Interactive Map** | Leaflet dark-mode map with colored severity markers and heatmap overlay |
| 📊 **Analytics Dashboard** | Charts for monthly trends, category breakdown, predictive risk zones |
| 🏆 **Gamification** | Points, badges, animated leaderboard — earn rewards for civic participation |
| 💬 **CivicBot** | Floating Gemini AI chatbot with multi-turn conversation |
| 🎤 **Voice Reporting** | Web Speech API for hands-free issue description |
| 📱 **Mobile Responsive** | Fully responsive dark glassmorphism design |
| ⚙️ **Admin Panel** | Manage issues, update status inline, assign departments |

---

## 🚀 Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/aayushpandey1930/community-hero.git
cd community-hero

# 2. Install dependencies
npm install

# 3. Set up environment variables
# Edit .env.local and add your GEMINI_API_KEY

# 4. Run the dev server
npm run dev
# Open → http://localhost:3000
```

> **Demo Mode**: Works instantly without any API keys. Click **"Try Demo"** on the login page.

---

## 🔑 Environment Variables

Create a `.env.local` file:

```env
# Required for AI features
GEMINI_API_KEY=your_key_from_aistudio.google.com

# Optional (enables real auth & database)
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              ← Landing Page
│   ├── dashboard/            ← Citizen Dashboard
│   ├── report/               ← Report Issue (5-step AI wizard)
│   ├── feed/                 ← Community Feed
│   ├── map/                  ← Interactive Map View
│   ├── issues/[id]/          ← Issue Detail + Timeline
│   ├── leaderboard/          ← Leaderboard with Podium
│   ├── analytics/            ← Analytics Dashboard
│   ├── admin/                ← Admin Panel
│   ├── profile/              ← User Profile
│   └── api/ai/
│       ├── analyze/route.ts  ← Gemini Vision API
│       └── chat/route.ts     ← Gemini Chat API
├── components/
│   ├── Navbar.tsx
│   ├── MapView.tsx           ← Leaflet Map
│   └── AIAssistant.tsx       ← CivicBot Chatbot
└── lib/
    ├── mock-data.ts          ← Demo data
    └── utils.ts
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 + Custom dark design system |
| AI | Google Gemini 1.5 Flash (Vision + Chat) |
| Maps | Leaflet.js + OpenStreetMap (no API key needed) |
| Charts | Recharts |
| Auth | Firebase Auth (with demo bypass) |
| Animations | Framer Motion |
| Notifications | Sonner |

---

## 📄 License

MIT © 2024 [Aayush Pandey](https://github.com/aayushpandey1930)
