# Backend - Aplikasi Booking Ruangan Universitas Siliwangi

Express.js API foundation for Booking Ruangan UNSIL.

## Requirements

- Node.js
- npm
- PostgreSQL connection string for Prisma

## Setup

```bash
npm install
cp .env.example .env
npx prisma generate
```

Fill `.env` with real Supabase, Google, Firebase, Cloudinary, and JWT values before development with protected services.

## Development

```bash
npm run dev
```

Health endpoint:

```txt
GET /api/health
```

## Validation

```bash
npm run build
npm run typecheck
npm run lint
```

## Architecture

Backend code follows the setup foundation:

```txt
route -> controller -> service -> repository -> Prisma
```

Only the health module is implemented during setup. Business endpoints must be added later inside their own module folders.
