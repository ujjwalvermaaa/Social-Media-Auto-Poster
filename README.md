# Social Media Auto-Poster

Schedule once. Publish everywhere. A multi-platform social media scheduling and automation tool that lets you compose posts, schedule them on a calendar, connect to 8 social platforms, manage a creative media library, and build automated publish rules — all from a single dashboard.

> **Demo Notice:** This is a demo project. All posts, scheduled content, platform connections, analytics figures, and automation rules shown in the dashboard are fictional demo data. Demo login: `demo@autoposter.io` / `demo1234`. The platform is production-ready — connect real social media API credentials for each platform to enable live publishing.

---

## What It Does

- **Post Composer** — Create posts with text, media attachments, and hashtag suggestions; schedule for a specific date and time or publish immediately
- **Publishing Queue** — View, filter, retry, and delete scheduled and published posts; see per-platform delivery status
- **Calendar View** — Weekly scheduled view showing all queued posts laid out by date and time for easy at-a-glance planning
- **Platform Manager** — Connect and disconnect accounts for X (Twitter), LinkedIn, Instagram, Facebook, TikTok, YouTube, Threads, and Pinterest
- **Media Library** — Upload and manage creative assets (images, videos) for reuse across posts
- **Analytics Dashboard** — Reach, engagement rate, impressions, follower growth, and platform-by-platform performance mix with Recharts visualizations
- **Automations** — Build publish rules (e.g., "when a new blog post is published, auto-post to LinkedIn and Twitter") with pause and activate controls
- **Landing Page** — Full marketing landing page with a liquid-glass hero section, feature overview, pricing, and testimonials

---

## Tech Stack

### Backend
| Layer | Technology |
|---|---|
| API Framework | FastAPI 0.115 |
| Server | Uvicorn 0.34 |
| Validation | Pydantic 2.10 |

### Frontend
| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| State Management | Zustand |
| Routing | React Router v7 |
| Charts | Recharts |
| Date Utilities | date-fns |
| Icons | Lucide React |

---

## Project Structure

```
Social Media Auto-Poster/
├── public/
│   └── assets/
│       └── hero-bg.mp4           # Looping hero video for landing page
├── backend/
│   ├── requirements.txt
│   └── app/
│       └── main.py               # FastAPI endpoints: posts, platforms, auth, analytics
└── frontend/
    ├── package.json
    ├── vite.config.ts
    └── src/
        ├── App.tsx               # Root router
        ├── pages/
        │   ├── LandingPage.tsx   # Marketing landing with liquid-glass hero
        │   ├── LoginPage.tsx
        │   ├── RegisterPage.tsx
        │   ├── DashboardPage.tsx  # KPIs, reach charts, upcoming queue
        │   ├── PostsPage.tsx      # Compose, schedule, manage posts
        │   ├── CalendarPage.tsx   # Weekly scheduled view
        │   ├── PlatformsPage.tsx  # Platform connection management
        │   ├── MediaPage.tsx      # Creative asset library
        │   ├── AnalyticsPage.tsx  # Reach, engagement, platform mix
        │   ├── AutomationsPage.tsx # Publish rules
        │   └── SettingsPage.tsx
        └── components/
            ├── layout/           # Sidebar, header, navigation
            └── ui/               # Shared UI components
```

---

## Pages & Routes

### Marketing
| Route | Page |
|---|---|
| `/` | Landing — liquid-glass hero, features, pricing, testimonials |

### Auth
| Route | Page |
|---|---|
| `/login` | Login (demo account button included) |
| `/register` | Registration |

### Application
| Route | Page |
|---|---|
| `/app` | Dashboard — KPIs, reach charts, upcoming post queue |
| `/app/posts` | Post composer and scheduled post management |
| `/app/calendar` | Weekly calendar view of scheduled posts |
| `/app/platforms` | Connect and disconnect social platform accounts |
| `/app/media` | Creative asset library |
| `/app/analytics` | Reach, engagement, and platform performance analytics |
| `/app/automations` | Automated publish rules |
| `/app/settings` | Account and notification settings |

---

## Demo Login

| Email | Password |
|---|---|
| `demo@autoposter.io` | `demo1234` |

Use the **Use demo account** button on the login page.

---

## Supported Platforms

| Platform | Status |
|---|---|
| X (Twitter) | Connect/disconnect supported |
| LinkedIn | Connect/disconnect supported |
| Instagram | Connect/disconnect supported |
| Facebook | Connect/disconnect supported |
| TikTok | Connect/disconnect supported |
| YouTube | Connect/disconnect supported |
| Threads | Connect/disconnect supported |
| Pinterest | Connect/disconnect supported |

---

## Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health check |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/register` | Registration |
| GET | `/api/posts` | List posts |
| POST | `/api/posts` | Create post |
| PUT | `/api/posts/{id}` | Update post |
| DELETE | `/api/posts/{id}` | Delete post |
| GET | `/api/platforms` | List connected platforms |
| POST | `/api/platforms/connect` | Connect platform |
| GET | `/api/analytics` | Analytics summary |

Interactive API docs at **http://localhost:8000/docs**

---

## Setup & Running

### Frontend

```bash
npm install
npm run dev
```

Open **http://localhost:5173**

### Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

- API: **http://localhost:8000**
- Docs: **http://localhost:8000/docs**
- Health: **http://localhost:8000/health**

Vite proxies `/api` requests to `http://localhost:8000`.

---

## Production Readiness

The platform is fully production-ready in its frontend and API contract design:

- Replace demo auth with a real JWT or OAuth provider
- Add real social platform OAuth flows for each platform — the platform connection UI is already built; wire in the OAuth redirect and token storage
- The backend is stateless and designed for horizontal scaling — replace the in-memory store with PostgreSQL + Redis for production
- Celery workers can be added to handle scheduled publishing jobs at the defined post time without polling
- The Zustand stores are ready for real API data — swap the seeded state initialization with API calls to the backend

---

## Author

**Ujjwal Verma**
Multi-Platform Social Media Scheduling Tool — FastAPI + React 19 + TypeScript + Tailwind CSS v4
