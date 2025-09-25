# AjiraSpot Job Portal (Next.js + Laravel)

A modern job portal inspired by dproz.com with Next.js + Tailwind (frontend) and Laravel + MySQL (backend).

## Monorepo Structure

- `frontend/` - Next.js 14 (App Router) + TailwindCSS
- `backend/` - Laravel 12 API (Sanctum-ready) + Scheduler + basic CRUD

## Requirements

- Node.js 18+ (Node 22 recommended)
- For backend: Either PHP 8.2 + Composer locally, or use Sail/Docker

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

App will run at `http://localhost:3000`.

## Backend Setup (Option A: Local PHP)

1) Install PHP 8.2+, Composer
2) Create env and app key

```bash
cd backend
cp .env.example .env
# Update DB connection in .env
composer install
php artisan key:generate
php artisan storage:link
php artisan migrate
php artisan serve
```

Server runs at `http://127.0.0.1:8000`.

## Backend Setup (Option B: Sail/Docker)

```bash
cd backend
cp .env.example .env
# set DB_* for mysql container if needed
composer install
php artisan sail:install --with=mysql,meilisearch,redis,mailpit
./vendor/bin/sail up -d
./vendor/bin/sail artisan migrate
```

API base: `http://localhost/api` (depending on your Sail port mapping).

## API Overview

- `GET /api/health`
- CRUD: `/api/categories`, `/api/companies`, `/api/jobs`, `/api/posts`
- Job actions: `POST /api/jobs/{id}/apply`, `POST/DELETE /api/jobs/{id}/save`
- Uploads: `POST /api/upload/logo`, `POST /api/upload/cv`
- Plans: `GET /api/plans`, `POST /api/checkout`

## Scheduling

- Jobs auto-unpublish after deadline (daily)
- Scraper command every 30 min: `php artisan jobs:scrape`

## Notes

- Auth pages and OAuth buttons are scaffolded on the frontend. Hook them to backend endpoints once Sanctum/Breeze is configured.
- Replace payment controller stub with Stripe/Flutterwave integration.