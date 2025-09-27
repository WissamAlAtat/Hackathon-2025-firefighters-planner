# 🚒 Firefighters Planner - Fire Station Duty Scheduler

> MVP application for automatic firefighter duty scheduling in Pibrac

## 🎯 Project Goal

Create a working prototype for automatic duty distribution between 9 professional and 50 volunteer firefighters with 24/7 service coverage.

## 👥 Roles and Stakeholders

- **Volunteer Firefighters** → want to see their schedule
- **Administrator (chef de caserne)** → wants to create schedules and manage replacements

## 📋 Backlog (User Stories)

### Core Features
- As an administrator, I want to add firefighters (with competencies: ambulance/incendie)
- As an administrator, I want to automatically generate monthly schedules
- As a volunteer, I want to see my schedule and duties
- As a volunteer, I want to indicate when I'm unavailable

### Nice-to-have
- Ability to swap shifts

## 🚀 MVP (what we can realistically build for hackathon)

### ✅ Essential Features
1. **Authentication** (simple: "admin" and "volunteer" roles)
2. **CRUD for firefighters** (admin can add/remove)
3. **Unavailability form** (volunteer marks days/hours)
4. **Auto-duty distribution algorithm:**
   - ensures minimum one ambulance-competent and one fire-competent per shift
   - distributes hours evenly
5. **Schedule display calendar** (table or calendar on frontend)

## 🏃‍♂️ Sprints (Agile/Kanban)

### Sprint 1 (day 1–2)
- [x] Set up environment (NestJS + DB + React)
- [x] Models: Firefighter, Shift, Availability
- [x] API: CRUD firefighters

### Sprint 2 (day 2–3)
- [ ] Implement availability input
- [ ] Basic duty distribution algorithm

### Sprint 3 (day 3–4)
- [ ] Admin interface: add/edit firefighters
- [ ] Volunteer interface: personal schedule calendar

### Sprint 4 (day 4–5)
- [ ] Final fixes + demo + deployment

## 🏗️ Technical Implementation Plan

### Architecture

#### Backend (NestJS + PostgreSQL)
**Entities:**
- `Firefighter` (id, name, role, skills, maxHours, ...)
- `Availability` (firefighterId, date, available: bool)
- `Shift` (id, date, timeSlot, assignedFirefighters[])

**Services:**
- `AuthService` (JWT, roles: admin/volunteer)
- `SchedulerService` (distribution algorithm)

**API endpoints:**
- `POST /firefighters` (create firefighter)
- `GET /schedule` (get schedule)
- `POST /schedule/generate` (generate)
- `POST /availability` (volunteer indicates days)

#### Frontend (React + Tailwind)
**Login** (JWT → save token)

**Admin panel:**
- Firefighters list
- "Generate Schedule" button
- Schedule table/calendar

**Volunteer panel:**
- Personal schedule calendar
- "I'm unavailable" form (checkbox by dates)

**UI Components (Tailwind + shadcn/ui):**
- Login form
- DataTable for firefighters
- Calendar (react-big-calendar or FullCalendar)
- Modal for availability input

### Deployment
- **Backend:** Railway/Render/Heroku (NestJS + DB)
- **Frontend:** Vercel/Netlify
- **Database:** PostgreSQL (via Supabase or Railway)

## 🧮 Auto-scheduling Algorithm (simplified for MVP)

1. Get list of firefighters and their availability
2. Go through month dates → for each shift:
   - select available firefighters with required competencies
   - distribute evenly (ensure hours are divided +/- equally)
3. Write to Shift table

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Build project
npm run build
```

## 📁 Project Structure

```
firefighters-planner/
├── apps/
│   ├── backend/        # NestJS application
│   └── frontend/       # React + Vite + Tailwind
├── packages/           # Shared libraries
│   └── types/          # Shared TypeScript types
├── docker-compose.yml  # Local database
└── package.json        # Root workspace
```

## 🛠️ Technologies

- **Backend:** NestJS, PostgreSQL, Prisma, JWT
- **Frontend:** React 18, Vite, Tailwind CSS
- **DevOps:** Docker, ESLint, Prettier

## 📝 License

MIT License - see [LICENSE](LICENSE) file

---

**Development Team:** Firefighters Planner Team  
**Hackathon:** La Mêlée Numérique 2025 - Hackathon
```
