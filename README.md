<div align="center">

# Alcovia

### A student focus app that makes deep work a habit

Mobile client and REST API for tracking focus sessions, coins, streaks and achievements.

[![Expo](https://img.shields.io/badge/Expo-54-000020?logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React_Native-0.81-61DAFB?logo=react&logoColor=white)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)](https://expressjs.com)
[![SQLite](https://img.shields.io/badge/SQLite-3-003B57?logo=sqlite&logoColor=white)](https://www.sqlite.org/)

![Platforms](https://img.shields.io/badge/platforms-iOS%20%7C%20Android%20%7C%20Web-lightgrey)

[Getting Started](#getting-started) &nbsp;·&nbsp; [API Reference](API-SPEC.md) &nbsp;·&nbsp; [Design Spec](designs/design-spec.html) &nbsp;·&nbsp; [Decisions](DECISIONS.md)

</div>

---

## Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [The Assignment](#the-assignment)
- [Core Requirements](#core-requirements)
- [Bonus Challenges](#bonus-challenges)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Reference](#api-reference)
- [How to Submit](#how-to-submit)
- [What We're Evaluating](#what-were-evaluating)
- [Rules](#rules)

## Features

- **Dashboard** — daily goal progress ring, streak and coin stats, and a weekly activity chart, matched to the provided design spec.
- **History** — filter sessions by today, this week, this month or all, with loading skeletons and a retryable error state.
- **Session Detail** — a focus/break timeline for each session, plus duration, coins and completion time.
- **Focus Timer** — deep focus, quick sprint and pomodoro modes with pause/resume, state persisted locally, and completed sessions posted back to the API.
- **Achievements** — a locked/unlocked achievement grid with progress bars and an overall completion summary.
- **REST API** — typed Express + SQLite endpoints with Zod validation and cursor-based pagination.

## Tech Stack

| Layer | Tools |
|-------|-------|
| Mobile | Expo 54, React Native 0.81, Expo Router 6, TypeScript |
| UI | Lucide icons, React Native SVG, animated skeleton loaders, Google Inter fonts |
| API | Node.js, Express 4, Zod |
| Data | SQLite (`better-sqlite3`), JSON fixtures and a seed script |
| Tooling | TypeScript, tsx, Babel, Expo CLI |

## The Assignment

**Time limit:** 48 hours from when you receive this.

You're building screens for a student focus app, the API that powers them, and optionally an automation workflow. A design spec, starter code, and seed data are provided. What you build on top of them is your call.

## Core Requirements

Everyone must complete these. This is what you're evaluated on.

### 1. Mobile app (React Native / Expo)

| Screen | Spec level | What this means |
|--------|-----------|-----------------|
| Dashboard | **Fully specced** | Design reference has exact measurements, colors, spacing. Match it closely. |
| History | **Partially specced** | Happy path is designed. Empty, loading, error, and pagination states are on you. |
| Session Detail | **No spec** | Tapping a session in History should go somewhere useful. Figure out what. |

### 2. Backend API (Express + SQLite)

The database schema, seed script, and fixture data are provided in `server/`. You build the route handlers for these endpoints (documented in `API-SPEC.md`):

- `GET /students/:id`
- `GET /students/:id/sessions` (with cursor-based pagination and filters)
- `GET /students/:id/sessions/:sessionId`
- `GET /students/:id/stats?period=week`

Pay attention to:
- Cursor-based pagination (not offset)
- The date format inconsistency between the sessions list and session detail endpoints (this is intentional, read the spec)
- Input validation and error handling

### 3. Documentation

- **DECISIONS.md** - fill in every section with your actual reasoning. This matters as much as the code.
- **Video demo** - 2-3 minute screen recording walking through your app. No narration required, but explain anything non-obvious.

## Bonus Challenges

These are optional. Complete any 2 or more and you're **guaranteed an interview**, regardless of how polished the core is.

### B1. Focus Timer
Build a Focus Timer screen accessible from the Dashboard's "Start Session" button. There is no design for this - you decide everything: timer UI, session type selection, pause/resume, and what happens when a session completes. Must POST to the `POST /students/:id/sessions` endpoint on completion.

### B2. Achievements Screen
Build the Achievements tab from the wireframe. You get the data shape and 12 achievement names. Everything visual is your decision: layout, locked vs unlocked treatment, progress visualization, animations. Must use `GET /students/:id/achievements`.

### B3. n8n Streak Workflow
When a student completes their daily goal (3 sessions), fire a webhook to an n8n workflow. Set up an n8n instance (local Docker or n8n.cloud free tier), create a workflow that does something useful with the notification, and make it idempotent (same student + same day = 1 notification). Payload documented in `API-SPEC.md`.

### B4. Tests
Write tests for your API. At minimum: pagination logic (cursor encoding/decoding, hasMore flag, edge cases) and the date format handling (epoch ms on list, ISO on detail).

### B5. Animations & Polish
Meaningful transitions between screens, skeleton loading states (not spinners), haptic feedback, or micro-interactions that make the app feel native.

## Project Structure

```text
alcovia/
├── app/                       # Expo Router screens
│   ├── (tabs)/
│   │   ├── index.tsx          # Dashboard
│   │   ├── history.tsx        # History
│   │   └── achievements.tsx   # Achievements
│   ├── session/[id].tsx       # Session detail
│   └── timer/index.tsx        # Focus timer
├── features/                  # Feature modules (api, hooks, components, services)
│   ├── dashboard/
│   ├── history/
│   ├── session/
│   ├── timer/
│   └── achievement/
├── components/                # Shared UI components
├── constants/Colors.ts        # Design tokens (colors, shadows, radii, spacing)
├── lib/api.ts                 # Axios client and API base URL
├── types/api.ts               # TypeScript types for API responses
├── designs/design-spec.html   # Visual reference
├── server/
│   ├── src/
│   │   ├── index.ts           # Express entrypoint and error handling
│   │   ├── db.ts              # SQLite schema and connection
│   │   ├── seed.ts            # Seed script
│   │   ├── routes/            # Route definitions
│   │   ├── controllers/       # Validation and HTTP responses
│   │   ├── service/           # Business logic and SQL queries
│   │   ├── validators/        # Zod schemas
│   │   └── utils/             # APIResponse and ApiError helpers
│   └── fixtures/              # JSON seed data
├── API-SPEC.md                # Endpoint reference
├── DECISIONS.md               # Implementation reasoning (required)
└── README.md
```

## Getting Started

**Prerequisites:** Node.js 20+ and npm. For the mobile app you'll also need the [Expo Go](https://expo.dev/go) app or an iOS/Android simulator.

```bash
# Mobile app
npm install
npx expo start

# Backend (separate terminal)
cd server
npm install
npm run seed
npm run dev
```

The API runs at `http://localhost:3000` and exposes routes under `/api`. The app points at the local server in development (`lib/api.ts` handles the Android emulator, iOS simulator and web hostnames). To enable the optional n8n streak notification, start the server with `N8N_WEBHOOK_URL` set to your workflow's webhook URL.

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/students/:id` | Student profile |
| `GET` | `/api/students/:id/sessions` | Paginated sessions with `limit`, `cursor` and `filter` |
| `GET` | `/api/students/:id/sessions/:sessionId` | Session detail with timeline |
| `GET` | `/api/students/:id/achievements` | Locked and unlocked achievements |
| `GET` | `/api/students/:id/stats?period=week` | Aggregated period stats |
| `POST` | `/api/students/:id/sessions` | Create a completed session |

Full request/response shapes, error codes and the date-format quirk are documented in [API-SPEC.md](API-SPEC.md).

## How to Submit

You'll receive a submission form link in the assignment email. You'll need:

1. Your GitHub repo link (public or invite @VibhorGautam)
2. Video demo link (Loom, Google Drive, or YouTube)
3. Which bonus challenges you completed

## What We're Evaluating

We care about decisions more than polish. A thoughtful app with rough edges beats a pixel-perfect app that doesn't handle edge cases.

Specifically:
- How closely you match the design spec (Dashboard)
- How you handle states the spec doesn't cover (loading, empty, error, pagination)
- How you deal with the intentional API quirks (date formats, cursor pagination)
- The quality of your DECISIONS.md answers
- Code organization and TypeScript usage

## Rules

- You can use any libraries you want
- You can restructure the starter code however you see fit
- AI tools are fine to use, but your DECISIONS.md and video demo should reflect your own understanding
- If something in the spec seems wrong or ambiguous, make a call and document it in DECISIONS.md
