# Maa Gayatri Hospital & Trauma Centre — Website

A multi-page hospital marketing site with a functional appointment booking
module and a real admin panel, built with Next.js 14 (App Router),
TypeScript, Tailwind CSS, Prisma, and NextAuth.js.

## Stack

- **Framework:** Next.js 14 (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Forms/validation:** react-hook-form + zod
- **Database:** PostgreSQL via Prisma ORM
- **Auth:** NextAuth.js (Credentials provider) for `/admin/*`

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up the database

You'll need a local (or hosted) PostgreSQL instance.

```bash
cp .env.example .env
```

Edit `.env` and set:

```
DATABASE_URL="postgresql://user:password@localhost:5432/maa_gayatri?schema=public"
NEXTAUTH_SECRET="generate one with: openssl rand -base64 32"
NEXTAUTH_URL="http://localhost:3000"
```

Then run the initial migration and generate the Prisma client:

```bash
npx prisma migrate dev --name init
```

### 3. Seed sample data

Seeds the six sample doctors and one admin login:

```bash
npx prisma db seed
```

Default admin login (change this immediately in a real deployment):

- **Email:** `admin@maagayatrihospital.com`
- **Password:** `ChangeMe123!`

If `prisma db seed` isn't picked up automatically, add this to
`package.json` (already included) and run `npx ts-node prisma/seed.ts`,
or install `ts-node` as a dev dependency:

```bash
npm install --save-dev ts-node
```

### 4. Run the dev server

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Project structure

```
src/
  app/                  Route segments (pages + API routes)
    admin/              Admin panel (auth-protected)
    api/                Route handlers: appointments, contact, enquiry, admin CRUD, NextAuth
    ...                 Public marketing pages
  components/           Shared UI (Header, Footer, cards, admin nav, etc.)
  data/                 Static content used by the UI (doctors, specialities, gallery, jobs)
  lib/                  Prisma client, NextAuth config, zod schemas, site constants
  types/                NextAuth type augmentation
prisma/
  schema.prisma         Data models
  seed.ts               Seed script (sample doctors + admin user)
```

## Admin panel

All routes under `/admin/dashboard`, `/admin/doctors`,
`/admin/appointments`, and `/admin/settings` are protected by
`middleware.ts` and require a signed-in session. `/admin/login` handles
authentication via NextAuth's Credentials provider, checking the
`AdminUser` table with bcrypt-hashed passwords.

- **Dashboard** — live counts of doctors, appointments, and recent enquiries, pulled directly from Postgres.
- **Doctors** — full CRUD (add, edit, delete) against `/api/admin/doctors`.
- **Appointments** — lists all bookings and lets you change status (pending/confirmed/cancelled) via `/api/admin/appointments/[id]`.
- **Settings** — editable hospital contact info (wired to local state in this version; swap in a `HospitalSettings` Prisma model if you want it persisted).

## Notes

- Contact form, enquiry form, and appointment booking write directly to
  Postgres via their API routes (`/api/contact`, `/api/enquiry`,
  `/api/appointments`).
- Doctor photos and other imagery are pulled from Unsplash for the
  placeholder build — swap in real hospital photography before launch, and
  update `next.config.js` `images.remotePatterns` if you host images
  elsewhere.
- The WhatsApp and call numbers live in `src/lib/site.ts` — update them
  there (and eventually move to the `Settings` page/table) for a real
  deployment.
