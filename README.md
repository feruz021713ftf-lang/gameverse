# GAMEVERSE

**Every Gamer Has a Place.**

Professional gaming platform for Uzbekistan and the world.

## 🎯 Overview

GAMEVERSE is a compact, modern gaming ecosystem where players can:

- Discover other gamers
- Find teammates (Squads)
- Join and organize tournaments
- Build a unified gaming identity
- Earn XP and unlock achievements
- Use the platform via Web + Telegram Bot + Mini App

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| i18n | next-intl (Uzbek + English) |
| Backend | Supabase (Auth, PostgreSQL, Storage, Realtime) |
| Telegram | Telegraf (Node.js) |
| Deploy | Vercel + Supabase |

## 📁 Project Structure

```
gameverse/
├── app/
│   └── [locale]/
│       ├── (main)/          # Main app pages (7 sections)
│       │   ├── home/
│       │   ├── discover/
│       │   ├── squads/
│       │   ├── tournaments/
│       │   ├── leaderboard/
│       │   ├── profile/
│       │   └── settings/
│       ├── auth/            # Login & Register
│       └── admin/           # Admin panel (skeleton)
├── components/
│   ├── layout/              # Header, Navigation
│   ├── ui/
│   ├── feed/
│   ├── profile/
│   ├── squads/
│   └── tournaments/
├── lib/
│   ├── supabase/            # Client & Server clients
│   ├── utils/
│   └── hooks/
├── locales/
│   ├── uz.json              # Uzbek translations
│   └── en.json              # English translations
├── supabase/
│   └── migrations/          # Full database schema + RLS
├── telegram-bot/
│   └── src/                 # Telegraf bot
├── types/                   # TypeScript interfaces
└── public/
```

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Copy `.env.example` to `.env.local` and fill in your keys:

```bash
cp .env.example .env.local
```

### 3. Database setup

1. Create a new project on [Supabase](https://supabase.com)
2. Run the migration:

```bash
# Using Supabase CLI
supabase db push
```

Or paste the contents of `supabase/migrations/001_initial_schema.sql` into the Supabase SQL Editor.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Telegram Bot (optional)

```bash
cd telegram-bot
npm install telegraf
# Set TELEGRAM_BOT_TOKEN in .env
npx ts-node src/index.ts
```

## 🗄 Database Schema

The migration includes:

- **profiles** – Gamer profiles with XP, level, Gamer ID
- **games** + **user_games** – Game catalog and user preferences
- **posts**, **comments**, **likes**, **follows** – Social feed
- **squads**, **squad_members**, **squad_invitations** – Team system
- **tournaments**, **tournament_entries**, **matches** – Tournament system
- **xp_transactions**, **achievements**, **user_achievements** – Gamification
- **quests**, **user_quests** – Daily/weekly quests
- **notifications**, **messages** – Communication
- **reports** – Moderation

All tables have proper indexes, foreign keys, and Row Level Security (RLS).

## 🌐 Internationalization

- Default language: **Uzbek (uz)**
- Secondary: **English (en)**
- Language switcher in header
- All UI text is externalized in `locales/`

## 📱 Main Navigation (exactly 7 sections)

1. **Home** – Feed, tournaments, recommendations
2. **Discover** – Search gamers & games
3. **Squads** – Find / create teams
4. **Tournaments** – Browse & register
5. **Leaderboard** – XP rankings
6. **My Profile** – Unified profile + achievements
7. **Settings** – Language, account, privacy, notifications

## 🎨 Design System

- Primary: `#8B5CF6` (Purple)
- Secondary: `#06B6D4` (Cyan)
- Background: `#09090F`
- Card: `#151522`
- Font: Inter
- Dark mode only (premium gaming feel)

## 📋 Development Roadmap

### Phase 1 — Foundation ✅ (this package)
- Project setup
- Database schema
- Auth pages
- Bilingual system
- Main layout + 7 pages
- Responsive navigation

### Phase 2 — Gamer Identity
- Real profile CRUD
- Favorite games
- Statistics
- Achievements system
- XP engine

### Phase 3 — Social
- Real posts / comments / likes
- Following system
- Discover filters

### Phase 4 — Gaming
- Squad Finder (full)
- Team management
- Games catalog
- Live leaderboard

### Phase 5 — Tournaments
- Tournament creation
- Registration (solo + team)
- Brackets
- Match results

### Phase 6 — Telegram
- Full bot commands
- Account linking
- Notifications
- Mini App

### Phase 7 — Launch
- Admin dashboard
- Security hardening
- Performance
- Production deploy

## ⚠️ Important Notes

- This is a **production-oriented foundation**, not a complete finished product.
- All major pages have real UI structure and translations.
- Database schema is complete and ready for real data.
- Buttons and forms currently use placeholder logic — connect them to Supabase in the next phases.
- Never expose `SUPABASE_SERVICE_ROLE_KEY` or `TELEGRAM_BOT_TOKEN` on the client.

## 📄 License

Private project. All rights reserved.

---

**GAMEVERSE** — Every Gamer Has a Place.
