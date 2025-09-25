# Job Portal (Next.js + Laravel)

A modern job portal inspired by `dproz.com`, built with Next.js + TailwindCSS (frontend) and Laravel + MySQL (backend).

## Prerequisites
- Node.js 18+ and npm
- PHP 8.2+
- Composer
- Optional: Docker (for MySQL via docker-compose)

## Getting Started

### Backend (Laravel)

1) Install dependencies and set up env
```
cd backend
cp .env.example .env
composer install
php artisan key:generate
```

2) Database
- Local default uses SQLite: ensure `database/database.sqlite` exists (auto-created by post-create script), then:
```
php artisan migrate --seed
php artisan storage:link
```
- MySQL via Docker:
```
cd /workspace
docker compose up -d mysql
# update backend/.env with MySQL creds from docker-compose.yml
php artisan migrate --seed
```

3) Run API server
```
php artisan serve --host=0.0.0.0 --port=8000
```

### Frontend (Next.js)
```
cd frontend
npm install
npm run dev -- --port 3000
```

Visit `http://localhost:3000`.

## Features
- Jobs, Companies, Categories, Blog posts (CRUD via REST API)
- Job applications with email notifications
- Auth ready (Sanctum; Breeze API recommended), OAuth (Google/LinkedIn) ready
- Role scaffolding ready (Spatie), Payments via Stripe SDK ready
- Scheduled scraper command and expiry cleanup

## API Endpoints (selected)
- GET `/api/jobs`, GET `/api/jobs/{id}`
- GET `/api/companies`, GET `/api/companies/{id}`
- GET `/api/categories`
- GET `/api/posts`, GET `/api/posts/{id}`
- POST `/api/jobs/{id}/apply`
- Authenticated: POST/PUT/DELETE endpoints for jobs, companies, categories, posts

## Notes
- Uploaded files stored in `storage/app/public` and served via `public/storage` symlink.
- Configure Sanctum stateful domains in `config/sanctum.php` and CORS if added.
- For production, point a web server at `backend/public` and deploy the Next.js app separately.