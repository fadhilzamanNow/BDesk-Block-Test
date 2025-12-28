# Vortex - Dashboard & Blog Platform

🔗 **Demo:** [https://vortex-fe-test-fadhil.netlify.app](https://vortex-fe-test-fadhil.netlify.app)

Aplikasi web yang dibangun menggunakan React 19, TypeScript, dan Vite. Proyek ini mencakup landing page, sistem autentikasi, dashboard admin, dan halaman blog.

## Tech Stack

- React 19 + TypeScript
- Vite (rolldown-vite)
- TanStack Router & React Query
- Tailwind CSS v4 + shadcn/ui
- Zustand (state management)
- React Hook Form + Zod (validasi form)

## Halaman

### Public Routes (Tanpa Login)

| Halaman | URL | Deskripsi |
|---------|-----|-----------|
| Landing Page | `/` | Halaman utama dengan hero section dan feature cards |
| Login | `/login` | Halaman login untuk masuk ke dashboard |
| Blog/Post | `/post` | Halaman daftar artikel dengan pencarian, filter tag, dan pagination |

### Private Routes (Perlu Login)

| Halaman | URL | Deskripsi |
|---------|-----|-----------|
| Dashboard | `/dashboard` | Halaman utama dashboard dengan statistik dan chart |
| Token | `/token` | Manajemen token |
| Category | `/category` | Manajemen kategori |
| Source | `/source` | Manajemen sumber data |
| Gateway | `/gateway` | Manajemen gateway |
| Mapper | `/mapper` | Manajemen mapper |
| Module Prompt | `/module-prompt` | Manajemen module prompt |
| User Management | `/user-management` | Manajemen pengguna |
| Role | `/role` | Manajemen role/hak akses |

## Cara Menjalankan

```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev

# Build untuk production
npm run build
```

## Kredensial Login (DummyJSON)

```
Username: emilys
Password: emilyspass
```

## Environment Variables

Copy file `.env.example` menjadi `.env`:

```bash
cp .env.example .env
```

Lalu isi dengan nilai berikut:

```
VITE_BACKEND_URL=https://dummyjson.com
DASHBOARD_BACKEND_URL=https://www.alphavantage.co
```

## Fitur

- ✅ Autentikasi dengan JWT (access token & refresh token)
- ✅ Protected routes (redirect ke login jika belum login)
- ✅ Responsive design (mobile & desktop)
- ✅ Sidebar navigation dengan sheet untuk mobile
- ✅ Blog dengan pencarian, filter tag, dan pagination
- ✅ Simpan artikel favorit (localStorage)
- ✅ Dashboard dengan chart data dari Alpha Vantage API
- ✅ Global loading indicator
- ✅ Toast notifications
