# Te Emprestei · TCG Loan Manager

Track who borrowed your TCG cards and when they should return. Full-stack Laravel 12 API + React 19 (Vite/Tailwind 4) with Sanctum authentication.

## Tech Stack
- Backend: Laravel 12, PHP 8.2+, Sanctum, Laravel Wayfinder; SQLite by default (MySQL/PostgreSQL supported).
- Frontend: React 19 + TypeScript, Vite 7, Tailwind CSS 4, Radix UI, Axios.
- Tooling: PHPUnit, Laravel Pint, ESLint, Prettier, Concurrently.

## Features
- Auth: register, login, logout using Sanctum tokens stored locally.
- Cards: name, game, edition, notes; deletion blocked when there is an active loan or history.
- People: contact info; deletion blocked with active loans/history.
- Loans: create with dates/reason; automatic status ACTIVE/OVERDUE/RETURNED; mark return with optional date.
- Dashboard: responsive lists and totals for cards, people, and loans.
- Seed data: demo user for quick local access.

## Requirements
- PHP >= 8.2 and Composer 2
- Node >= 22 and npm
- Database: SQLite works out of the box; set `DB_*` if using MySQL/PostgreSQL.

## Quick Setup (development)
1. Copy env vars: `cp .env.example .env`
2. Database
   - SQLite (default): `touch database/database.sqlite`  
     Windows: `type NUL > database\database.sqlite`
   - Or set `DB_*` in `.env` for another engine.
3. PHP deps: `composer install`
4. App key: `php artisan key:generate`
5. Migrations + seed: `php artisan migrate --seed`
6. JS deps: `npm install`
7. Run the stack:  
   - Terminal 1: `php artisan serve`  
   - Terminal 2: `npm run dev`  
   - Or everything together: `composer dev` (API + queue listener + Vite in parallel).
8. Open http://localhost:8000. API answers on `/api`; set `VITE_API_BASE_URL` in `.env` if using a different host/port.

Seed credentials: `test@example.com` / `password`.

## Useful Scripts
- `composer setup` — installs deps, copies `.env`, generates key, runs migrations, builds assets.
- `composer test` — Pint (test mode) + PHPUnit.
- `composer lint` — format PHP with Pint.
- `npm run lint` — ESLint with `--fix`.
- `npm run format` / `npm run format:check` — Prettier.
- `npm run build` — Vite build for production; `npm run build:ssr` builds SSR bundle.

## Project Layout
- `app/Http/Controllers` — auth, cards, people, loans with standardized JSON responses.
- `app/Models` — loan status rules and deletion guards.
- `resources/js/src` — React SPA (Dashboard, Cards, People, Loans, Login, Register) with Radix/Tailwind.
- `database/migrations` — schema for cards, people, loans, Sanctum tokens.
- `database/seeders` — demo user.

## Production (outline)
1. Configure `.env` and database.
2. `composer install --no-dev --optimize-autoloader`
3. `php artisan key:generate` (if not yet set)
4. `php artisan migrate --force`
5. `npm ci && npm run build`
6. Point your web server (Nginx/Apache) to `public/`.

## License
MIT.
