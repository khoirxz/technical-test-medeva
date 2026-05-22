# Medeva — Room Category Management

Aplikasi manajemen kategori ruangan rawat inap dengan sistem RBAC (Role-Based Access Control), dibangun di atas **npm workspaces monorepo**.

---

## Tech Stack

| Layer          | Teknologi                                                                                        |
| -------------- | ------------------------------------------------------------------------------------------------ |
| **Frontend**   | React 19, Vite, TanStack Router, TanStack Query, Zustand, Tailwind CSS v4, shadcn/ui (base-nova) |
| **Backend**    | Express 5, Prisma ORM, SQLite, JWT (jsonwebtoken), bcryptjs                                      |
| **Validation** | Yup (backend + frontend)                                                                         |
| **Shared**     | `@medeva/shared` — TypeScript interfaces bersama backend & frontend                              |

---

## Prerequisites

- **Node.js** >= 20
- **npm** >= 10

---

## Quick Start

```bash
# 1. Clone & install semua dependencies (dari root)
npm install

# 2. Salin environment variables
cp backend/.env.example backend/.env

# 3. Isi JWT_SECRET di backend/.env (minimal 32 karakter)
#    PORT=3000
#    JWT_SECRET=your-256-bit-secret-here-min-32-chars
#    DATABASE_URL="file:./dev.db"

# 4. Build shared package (wajib sebelum backend/frontend)
npm run build -w @medeva/shared

# 5. Generate Prisma client + migrasi + seed data
cd backend
npx prisma generate
npx prisma db push
npx prisma db seed
cd ..

# 6. Jalankan backend + frontend bersamaan
npm run dev
```

Backend berjalan di `http://localhost:3000`, frontend di `http://localhost:5173`.  
Frontend mem-proxy `/api/*` ke backend (prefix `/api` otomatis di-strip).

---

## Environment Variables

File: `backend/.env`

| Variable       | Wajib  | Default           | Keterangan                                |
| -------------- | ------ | ----------------- | ----------------------------------------- |
| `PORT`         | Tidak  | `3000`            | Port backend Express                      |
| `JWT_SECRET`   | **Ya** | —                 | Secret key untuk menandatangani JWT token |
| `DATABASE_URL` | Tidak  | `"file:./dev.db"` | Path file SQLite                          |

---

## Default Credentials (Seed)

| Role      | Email               | Password   | Klinik ID                              |
| --------- | ------------------- | ---------- | -------------------------------------- |
| **Admin** | `admin@medeva.test` | `admin123` | `550e8400-e29b-41d4-a716-446655440000` |
| **User**  | `user@medeva.test`  | `user123`  | `550e8400-e29b-41d4-a716-446655440000` |

---

## API Endpoints

Semua endpoint kecuali `/auth/login` dan `/health` membutuhkan header:  
`Authorization: Bearer <token>`

### Auth

| Method | Endpoint      | Auth   | Deskripsi                                                        |
| ------ | ------------- | ------ | ---------------------------------------------------------------- |
| `POST` | `/auth/login` | Public | Login dengan `klinikId`, `email`, `password` → return JWT + user |

### Klinik

| Method | Endpoint  | Auth  | Deskripsi                        |
| ------ | --------- | ----- | -------------------------------- |
| `GET`  | `/klinik` | Token | Data klinik dari user yang login |

### Kategori Ruangan

| Method | Endpoint                | Auth  | Deskripsi                                                 |
| ------ | ----------------------- | ----- | --------------------------------------------------------- |
| `GET`  | `/kategori-ruangan`     | Token | List kategori ruangan (pagination, search, status filter) |
| `GET`  | `/kategori-ruangan/:id` | Token | Detail satu kategori ruangan                              |
| `POST` | `/kategori-ruangan`     | Admin | Tambah kategori ruangan                                   |
| `PUT`  | `/kategori-ruangan/:id` | Admin | Edit kategori ruangan (termasuk toggle `isActive`)        |

### Kelas Ruangan

| Method | Endpoint             | Auth  | Deskripsi                                              |
| ------ | -------------------- | ----- | ------------------------------------------------------ |
| `GET`  | `/kelas-ruangan`     | Token | List kelas ruangan (pagination, search, status filter) |
| `GET`  | `/kelas-ruangan/:id` | Token | Detail satu kelas ruangan                              |
| `POST` | `/kelas-ruangan`     | Admin | Tambah kelas ruangan                                   |
| `PUT`  | `/kelas-ruangan/:id` | Admin | Edit kelas ruangan (termasuk toggle `isActive`)        |

### Health

| Method | Endpoint  | Auth   | Deskripsi         |
| ------ | --------- | ------ | ----------------- |
| `GET`  | `/health` | Public | Cek status server |

### Query Parameters untuk List Endpoint

| Param     | Tipe                          | Default | Keterangan                 |
| --------- | ----------------------------- | ------- | -------------------------- |
| `page`    | number                        | `1`     | Halaman                    |
| `perPage` | number                        | `10`    | Item per halaman (maks 50) |
| `search`  | string                        | —       | Filter nama (contains)     |
| `status`  | `all` / `active` / `inactive` | `all`   | Filter status aktif        |

---

## Project Structure

```
medeva/
├── shared/                        # TypeScript interfaces bersama
│   └── src/
│       ├── types.ts               # IUser, IKlinik, IKelasRuangan, IKategoriRuangan, dll.
│       └── index.ts               # Re-export
│
├── backend/                       # Express API
│   ├── prisma/
│   │   ├── schema.prisma          # Model: Klinik, User, KelasRuangan, KategoriRuangan
│   │   └── seed.ts                # Data awal (klinik, 2 user, kelas, kategori ruangan)
│   └── src/
│       ├── controllers/           # Handler per entity (klinik, kelas, kategori, auth)
│       ├── routes/                # Definisi route + middleware
│       │   └── index.ts           # Registrasi semua route
│       ├── middlewares/           # verifyToken, checkAdmin, handleError
│       ├── types/                 # auth.ts (JWT payload guard), express.d.ts
│       ├── database/prisma.ts     # Prisma client instance
│       ├── app.ts                 # Express app setup
│       └── server.ts              # Entry point
│
├── frontend/                      # React + Vite
│   └── src/
│       ├── components/            # UI: AppSidebar, RoomCard, RoomForm, KelasForm, SiteHeader, dll.
│       │   └── ui/                # shadcn/ui components
│       ├── hooks/                 # Custom hooks (useKelasRuangan, useKategoriRuangan, useKlinik, dll.)
│       ├── pages/                 # Halaman: HomePage, LoginPage, RoomsPage, KelasRuanganPage
│       ├── services/              # API client (http.ts + per-entity service)
│       ├── stores/                # Zustand store (authStore)
│       ├── const/                 # Konstanta (facilities.ts)
│       ├── lib/                   # Utility (cn.ts dari shadcn)
│       └── routes/                # Route config (routeConfig.tsx)
│
└── package.json                   # Root — workspaces definitions
```

---

## Architecture

### RBAC Flow

```
Login → POST /auth/login → JWT { userId, klinikId, namaLengkap, isAdmin }
                                ↓
                  Frontend simpan token + user ke Zustand (persisted localStorage)
                                ↓
              Setiap request: header Authorization: Bearer <token>
                                ↓
                  Backend verifyToken → req.user
                                ↓
                  checkAdmin (write endpoints) → tolak jika !isAdmin
```

- **Admin**: dapat GET (read) + POST/PUT (create/update) + toggle status
- **User**: hanya GET (read), tombol Tambah/Edit/Nonaktifkan disembunyikan

### Frontend State Management

- **Zustand + persist**: token JWT dan data user (disimpan di localStorage)
- **TanStack Query**: caching, refetch, dan mutation untuk semua data API
- **State lokal**: `showForm`, `search`, `page`, `status` filter per page — via `useState`

### Form Validation

- **Backend**: Yup schema tiap endpoint create/update → `validate()` + `stripUnknown`
- **Frontend**: Yup schema direplikasi di komponen form → validasi sinkron sebelum submit, error per-field
- **Login**: Yup schema `loginSchema` — `klinikId` required, `email` required + valid format, `password` min 6

---

## Data Flow Example (Admin)

1. Buka `http://localhost:5173/login`
2. Login sebagai admin (`admin@medeva.test` / `admin123`)
3. Header menampilkan nama klinik dari `GET /klinik`
4. Klik "Kategori Ruangan" di sidebar
5. List kategori ruangan muncul dengan pagination + search + filter status
6. Klik "Tambah" → form panel muncul
7. Isi form → Simpan → `POST /kategori-ruangan` → list ter-refresh
8. Klik item di list → form terisi → edit → `PUT /kategori-ruangan/:id`
9. Klik "Nonaktifkan" → dialog konfirmasi → Ya → `PUT` dengan `isActive: false`

---

## Commands

| Perintah                          | Dari    | Keterangan                               |
| --------------------------------- | ------- | ---------------------------------------- |
| `npm install`                     | root    | Install semua workspace                  |
| `npm run dev`                     | root    | Jalankan backend + frontend              |
| `npm run dev:backend`             | root    | Backend saja                             |
| `npm run dev:frontend`            | root    | Frontend saja                            |
| `npm run build`                   | root    | Build semua workspace                    |
| `npm run build -w @medeva/shared` | root    | Build shared saja (lakukan pertama kali) |
| `npm run lint`                    | root    | Lint semua workspace                     |
| `npx prisma generate`             | backend | Generate Prisma client                   |
| `npx prisma db push`              | backend | Push schema ke SQLite                    |
| `npx prisma db seed`              | backend | Seed data awal                           |

---

## Trade-offs & Catatan

- **SQLite** Saya menggunakan SQLite karen menyesuaikan kebutuhan, data yang tidak kompleks dan fokus saya dalam menyimpan data, tidak untuk production atau pengolahan data yang berat seperti kasus SIMRS.
- **Yup duplikasi** (backend + frontend) — Validasi YUP pada frontend dan backend, saya gunakan untuk hardening kontrak data di lingkungan frontend dan backend, untuk kedepannya bisa direfactor dalam shared package sehingga 1 resouce bisa digunakan bersamaan dan perubahan cukup dilakukan 1 kali.
- **`fasilitasRuangan` disimpan sebagai comma-separated string** — ruangan saya gunakan hardcoded array yang disimpan dalam database, karena data relatif sedikit maka cara ini sudah cukup, jika dalam kasus yang lebih besar seperti SIMRS lebih baik digunakan relasi many-to-many.
- **`hargaRuangan` sebagai VARCHAR** — Saya menggunakan VARCHAR untuk mempermudah proses format, tidak disarankan untuk production tapi karena tidak ada logika bisnis yang bergantung pada hargaRuangan, menggunakan cara ini lebih mudah untuk saya terutama dalam fetching data.
- **Monorepo** — saya menggunakan monorepo untuk memangkas waktu pekerjaan dan lebih mudah karena beberapa resource bisa digunakan bersamaan seperti kontrak data yang akan digunakan input.
- **Route dinamis dan Tanstack Route** — Saya menggunakan route dinamis pada frontend untuk mempermudah pembuatan route, Tanstack Route memiliki fitur layout serta type-safety. Hal ini mempermudah saya mengimplementasikan halaman.

---

## Pengujian input dengan role user

Hasil pengujian berhasil di endpoint POST /kelas-ruangan
docs/1.png
