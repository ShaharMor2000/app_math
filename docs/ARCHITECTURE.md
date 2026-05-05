# MathCoach Architecture And Implementation Plan

## Product Direction

MathCoach is a bilingual AI-powered math coach for grades 7-10. The product combines personalized diagnostics, adaptive practice, AI explanations, gamification, and naturally embedded Zionist values through story-based math challenges.

The application is designed around two protected user areas:

- Student: diagnostic test, dashboard, AI coach, practice, leaderboard, profile.
- Admin: analytics, users, learning progress, question bank, AI-generated approval queue, missions, leagues, medals, weekly challenges.

## Technical Stack

- Frontend: React, TypeScript, Vite, MUI, Framer Motion, React Router, React Query, i18next.
- Backend: Node.js, Express, TypeScript, MongoDB, Mongoose.
- Auth: JWT access token with role-based route protection.
- AI layer: provider-agnostic service interface with deterministic fallback responses for local development.
- Internationalization: Hebrew and English resource files, RTL/LTR direction switching, localized content fields in MongoDB.

## Monorepo Layout

```text
frontend/
  src/
    app/                 App shell, router, providers
    api/                 API client and typed endpoints
    components/          Shared layout, cards, controls, empty/loading states
    features/            Feature pages by domain
    i18n/                Hebrew and English resources
    theme/               MUI theme, RTL cache, design tokens

backend/
  src/
    config/              Environment and database setup
    controllers/         Route handlers
    middleware/          Auth, errors, request guards
    models/              MongoDB schemas
    routes/              Express routers
    seed/                Seed data and sample content
    services/            AI, gamification, learning path, analytics
    utils/               Shared backend helpers
```

## MongoDB Collections

- users: shared auth profile, role, language, status.
- students: grade, level, league, points, streak, diagnostic state, strengths, weaknesses.
- admins: permissions and admin profile metadata.
- questions: validated question bank.
- aiGeneratedQuestions: pending AI-generated questions awaiting approval.
- studentAnswers: submitted answers and correctness metadata.
- mistakeAnalyses: technical/conceptual classification and remediation.
- learningPaths: personalized topic sequence and mastery state.
- missions: daily and weekly missions.
- weeklyChallenges: national Zionist-value challenges.
- pointsLedger: auditable points events.
- medals: achievements definitions.
- leagues: league thresholds and promotion rules.
- leaderboards: weekly and all-time rankings.
- aiInsights: saved AI recommendations and learning observations.

## API Surface

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/me`
- `POST /api/diagnostic/start`
- `POST /api/diagnostic/answer`
- `GET /api/student/dashboard`
- `GET /api/practice/next`
- `POST /api/practice/answer`
- `POST /api/coach/message`
- `GET /api/questions`
- `POST /api/questions`
- `PATCH /api/questions/:id`
- `DELETE /api/questions/:id`
- `GET /api/leaderboard`
- `GET /api/profile`
- `GET /api/admin/overview`
- `GET /api/admin/questions`
- `PATCH /api/admin/ai-questions/:id/approve`
- `GET /api/admin/challenges`
- `POST /api/admin/challenges`

## AI Logic

The AI service is isolated behind `AiCoachService`.

Responsibilities:

- Generate adaptive diagnostic questions.
- Classify student level from answer history.
- Detect technical calculation errors vs conceptual misunderstanding.
- Generate hints, explanations, and follow-up questions.
- Recommend the next topic and difficulty.
- Draft weekly challenge content and AI-generated questions.
- Persist useful insights to MongoDB.

In production this service can call a model provider. In this scaffold it returns deterministic responses so the app works locally without external keys.

## UX Plan

The UI uses a premium playful dashboard aesthetic:

- Colorful progress cards, league badges, medals, challenge panels, and animated feedback.
- Hebrew-first RTL experience with LTR parity in English.
- Responsive navigation: permanent desktop rail and compact mobile drawer.
- Dark/light mode support through MUI theme tokens.
- Framer Motion for route transitions, cards, counters, progress bars, and answer feedback.
- Accessible controls, semantic headings, keyboard-visible focus states, and color contrast-aware palettes.

## Implementation Phases

1. Foundation: monorepo, configs, theming, i18n, auth shell, seed data.
2. Learning core: diagnostic, practice generation, answer checking, mistake analysis, learning path.
3. Gamification: points, streaks, medals, leagues, leaderboard, national challenge.
4. AI coach: chat, hints, explanations, next-topic recommendations, insight persistence.
5. Admin: question bank, approval workflow, analytics, challenge editor.
6. Production hardening: tests, observability, model safety validation, rate limits, input validation, deployment pipelines.
