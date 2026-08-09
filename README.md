# StudentShield 🛡️

**One campus. Every kind of help.**

StudentShield is a student-first campus coordination platform combining safety, emergency guidance, peer skill exchange, campus events, community conversations and structured student feedback.

## Core modules

- 🚨 **Emergency coordination** — health, lost items, harassment and disasters; severity, status, location and responder workflow.
- 🤖 **Emergency AI** — cautious first-aid and emergency guidance. AI assists; it does not diagnose or replace emergency services.
- 🧯 **Disaster Help** — fire, earthquake, flood, gas leak and crowd-crush safety instructions plus emergency contacts.
- 🟢 **Safety check-in** — students can mark themselves safe or request help during a campus incident.
- 📍 **Structured location** — building, floor, room/area and optional browser coordinates.
- 🤝 **SkillSwap** — reciprocal barter matching where skills are the currency; no money required.
- 🌈 **Campus Pulse** — coding, auditions, dance, photography, hackathons, workshops, sports and clubs.
- 💬 **Community** — topic spaces with Normal and Anonymous modes.
- 📣 **Feedback** — category-specific complaints with severity and trackable status.
- 📌 **My Activity** — a unified trail of emergency reports, swaps, event registrations and complaints.
- 🔔 **Notifications** — safety, SkillSwap, event and feedback updates.

## Tech stack

- React + Vite
- Express.js
- SQLite + better-sqlite3
- JWT authentication
- Zod request validation
- bcrypt password hashing
- Optional OpenAI Responses API integration

## Local setup

Use **Node 22.x**.

### Server

```bash
cd server
npm install
cp .env.example .env
npm run seed
npm run dev
```

### Client

```bash
cd client
npm install
npm run dev
```

Demo accounts use `Password123!`.

## Safety note

StudentShield is a coordination and information layer. In a real deployment, emergency actions should be integrated with the institution's official security/medical response team and local emergency services. AI output is general safety guidance only.

## Scalability path

SQLite can be moved to PostgreSQL for multi-campus deployments, real-time notifications can use a queue/websocket layer, and campus SSO can replace demo authentication. Responder access should remain role-based and privacy-sensitive.
