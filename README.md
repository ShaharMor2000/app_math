# MathCoach

AI-powered bilingual math coaching platform for grades 7-10 with adaptive practice, gamification, national weekly challenges, and admin content management.

## Stack

- Frontend: React, TypeScript, Vite, MUI, Framer Motion, React Query, i18next.
- Backend: Node.js, Express, TypeScript, MongoDB, Mongoose, JWT auth.
- Languages: Hebrew and English with RTL/LTR switching.

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example` and update values if needed.

3. Start MongoDB locally at `mongodb://127.0.0.1:27017/mathcoach`.

4. Seed demo data:

```bash
npm run seed
```

5. Start both apps:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:4000`

## Demo Accounts

- Student: `student@mathcoach.local` / `Password123`
- Admin: `admin@mathcoach.local` / `Password123`

## Implemented Product Areas

- Student login/register and admin login.
- Role-protected student and admin routes.
- Student dashboard with points, league, medals, streak, missions, weekly challenge, learning progress, AI insights, weaknesses, and recommendation.
- AI coach chat with provider-agnostic service layer and local deterministic responses.
- Practice screen with question metadata, answer submission, hints, AI explanations, points, and mistake analysis.
- Leaderboard and profile screens.
- Admin overview with metrics, question bank management shell, AI approval route, and challenge editor shell.
- MongoDB schemas for users, students, admins, questions, AI-generated questions, student answers, mistake analysis, learning paths, missions, weekly challenges, points, medals, leagues, leaderboards, and AI insights.

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
