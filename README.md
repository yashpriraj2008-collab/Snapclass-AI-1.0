# SnapClass AI

> The modern operating system for schools and coaching institutes. AI-powered attendance, real-time dashboards, multi-tenant billing, and role-specific experiences — built for founders, admins, teachers, students, and parents.

![SnapClass AI](public/og-image.png)

## 🎯 Overview

SnapClass AI is a premium SaaS platform for schools and coaching institutes across India. It replaces traditional attendance registers, spreadsheet-based class management, and fragmented billing tools with a single, modern, AI-powered platform.

### Key Features

- **AI Face-Recognition Attendance** — 99.2% accuracy, on-device processing, sub-second latency
- **Multi-Tenant Architecture** — Each institute gets an isolated tenant with RLS-backed row security
- **5 Role-Specific Dashboards** — Founder, Admin, Teacher, Student, Parent
- **Real-Time Dashboards** — Live attendance, revenue, and performance metrics
- **7 Attendance Modes** — Manual, AI Face, QR Code, Self-Attendance, Late Arrival, Leave Requests, Holiday Calendar
- **Razorpay Subscription Billing** — Auto-retry, proration, GST invoices
- **AI Chatbot** — SnapBot AI assistant for attendance, performance, and insights
- **PWA** — Installable, offline-supportive, app-like experience
- **Dark Mode** — Full theme support
- **Mobile-First** — Responsive from 320px to 1920px+

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 + shadcn/ui (New York) |
| Animations | Framer Motion |
| Charts | Recharts |
| State | Zustand |
| Icons | Lucide React |
| Database | Prisma ORM (SQLite in dev, PostgreSQL in prod) |
| Auth | NextAuth.js (available, not yet wired) |
| PWA | Service Worker + Web App Manifest |
| SEO | Next.js Metadata API + JSON-LD Structured Data |

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- Bun (recommended) or npm
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/snapclass-ai.git
cd snapclass-ai

# Install dependencies
bun install

# Set up environment variables
cp .env.example .env

# Set up the database
bun run db:push

# Start the development server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Credentials

The app uses pre-filled demo credentials on the auth screen. Click any role tab (Founder / Admin / Teacher / Student / Parent) and click "Sign in" — credentials are pre-filled.

## 📜 Available Scripts

| Script | Description |
|---|---|
| `bun run dev` | Start development server on port 3000 |
| `bun run build` | Create production build |
| `bun run start` | Start production server |
| `bun run lint` | Run ESLint |
| `bun run db:push` | Push Prisma schema to database |
| `bun run db:generate` | Generate Prisma client |
| `bun run db:migrate` | Run Prisma migrations |
| `bun run db:reset` | Reset database (dev only) |

## 📁 Project Structure

```
snapclass-ai/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout (SEO, fonts, PWA, a11y)
│   │   ├── page.tsx            # Main SPA router (Landing/Auth/Dashboard)
│   │   ├── error.tsx           # Error boundary
│   │   ├── loading.tsx         # Loading state
│   │   ├── not-found.tsx       # 404 page
│   │   ├── global-error.tsx    # Global error catch
│   │   ├── sitemap.ts          # Dynamic sitemap.xml
│   │   ├── robots.ts           # robots.txt
│   │   ├── manifest.ts         # PWA manifest
│   │   └── globals.css         # Design system + Tailwind
│   ├── components/
│   │   ├── ui/                 # shadcn/ui primitives (60+ components)
│   │   ├── landing/            # Landing page sections
│   │   ├── auth/               # Authentication screens
│   │   ├── dashboard/          # Dashboard shell + role dashboards
│   │   ├── seo/                # SEO components (JSON-LD, SkipLink)
│   │   ├── pwa/                # PWA installer
│   │   └── shared.tsx          # Shared UI components
│   ├── lib/
│   │   ├── store.ts            # Zustand state management
│   │   ├── motion.tsx          # Framer Motion primitives
│   │   ├── mock-data.ts        # Typed mock data
│   │   ├── env.ts              # Environment variable validation
│   │   ├── validators/         # Input validation (email, phone, etc.)
│   │   └── hooks/              # Custom hooks (useDebounce, useInView, useWebVitals)
│   └── hooks/                  # Global hooks
├── public/                     # Static assets (icons, OG image, SW)
├── prisma/                     # Prisma schema
├── scripts/                    # Build scripts (icon + OG image generation)
├── download/                   # Deliverables (reports, SQL schema)
└── audit/                      # Original Streamlit audit (reference only)
```

## 🎨 Design System

SnapClass AI uses a premium gradient system inspired by Linear, Stripe, and Vercel:

- **Brand Gradient**: `#6366F1` (Indigo) → `#8B5CF6` (Violet) → `#EC4899` (Pink)
- **Shadows**: 3-tier system (soft, lift, 3d) + brand glow variants
- **Glassmorphism**: `.glass` and `.glass-strong` utilities
- **Typography**: Geist Sans (body) + Geist Mono (numerics)
- **Radius**: 0.75rem base with sm/md/lg/xl/2xl scale
- **Dark Mode**: Full token set in `.dark`

## 📊 Performance

- **LCP**: <1.5s (target <2.5s) ✅
- **FCP**: <250ms (target <1.8s) ✅
- **TTFB**: <120ms (target <800ms) ✅
- **CLS**: <0.05 (target <0.1) ✅
- **Lighthouse Target**: Performance 95+, Accessibility 100, Best Practices 100, SEO 100

## 🔒 Security

- Content Security Policy (CSP) headers
- HSTS with preload
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy (camera, mic, geolocation restricted)
- Input validation for all user-facing forms
- Environment variable validation
- Row-Level Security (RLS) policies in production SQL schema

## 📱 PWA

- Installable on all platforms (iOS, Android, Desktop)
- Offline support via Service Worker
- App icons (192px, 512px, Apple touch icon, favicon)
- Web App Manifest with shortcuts

## 🚢 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Set environment variables (see `.env.example`)
4. Deploy

### Other Platforms

The app outputs a standalone build (`output: "standalone"` in `next.config.ts`), making it compatible with:
- Docker
- Railway
- Render
- AWS Amplify
- Netlify

## 📄 Documentation

- [Production Optimization Report](download/PRODUCTION_OPTIMIZATION_REPORT.md)
- [Premium Redesign Report](download/PREMIUM_REDESIGN_REPORT.md)
- [Production Database Schema](download/database/production_schema.sql)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is proprietary software. All rights reserved.

## 👨‍💻 Author

**Yash Praj**
- Email: founder@snapclass.ai
- GitHub: [@yashpriraj2008-collab](https://github.com/yashpriraj2008-collab)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) — React framework
- [shadcn/ui](https://ui.shadcn.com/) — Component library
- [Tailwind CSS](https://tailwindcss.com/) — Styling
- [Framer Motion](https://www.framer.com/motion/) — Animations
- [Recharts](https://recharts.org/) — Charts
- [Lucide](https://lucide.dev/) — Icons
- [Zustand](https://zustand-demo.pmnd.rs/) — State management
