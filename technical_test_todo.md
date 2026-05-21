# Technical Test — Room Category Management (React + Express)

> **Stack**: React + Vite · Express.js · Tailwind CSS · JWT · Yup  
> **Rubrik**: Kode & Struktur · RBAC · Yup & UX Error · Responsive · Dokumentasi (masing-masing 0–5)

---

## Ringkasan

Bangun aplikasi **Room Category Management** dengan:
- **RBAC**: Admin → GET/POST/PUT; User → GET only
- **JWT Auth**: Semua endpoint sensitif diproteksi middleware
- **Validasi Yup**: Form login & form ruangan dengan pesan error yang jelas
- **Responsive**: 3 kolom (desktop ≥1024px) → 2 kolom (tablet ≥768px) → list vertikal (mobile <768px)
- **Pagination & Search** di halaman daftar ruangan

---

## Todo-List

### 1 · Setup & Struktur Proyek

- [ ] Init repo — dua folder: `/frontend` (React+Vite) dan `/backend` (Express)
- [ ] Setup folder struktur frontend: `components/`, `hooks/`, `services/`, `utils/`, `pages/`
- [ ] Setup folder struktur backend: `routes/`, `controllers/`, `services/`, `middlewares/`
- [ ] Konfigurasi Vite proxy ke Express (`vite.config.js` → `server.proxy`)
- [ ] Setup Tailwind CSS di frontend
- [ ] Buat file `.env` untuk `JWT_SECRET` dan port backend

---

### 2 · Database & Seed Data

- [ ] Pilih database: SQLite (paling mudah) / PostgreSQL / JSON mock
- [ ] Buat schema tabel: `users` (id, username, email, password, role, klinik_id)
- [ ] Buat schema tabel: `kategori_ruangan` (id, nama, deskripsi, kelas_ruangan_id, dst.)
- [ ] Buat tabel master: `klinik` dan `kelas_ruangan`
- [ ] Buat seeders/fixtures untuk data awal (minimal 5–10 ruangan)
- [ ] Seed 2 user: satu role `admin`, satu role `user`

---

### 3 · Backend Express — Auth & RBAC

- [ ] `POST /auth/login` → validasi kredensial, return JWT access token
- [ ] Middleware `verifyToken`: decode JWT, attach user ke `req`
- [ ] Middleware `checkRole(role)`: tolak jika role tidak cocok
- [ ] `GET /kategori-ruangan` → bisa diakses admin & user (dengan pagination + search)
- [ ] `GET /kategori-ruangan/:id` → hanya user & admin
- [ ] `POST /kategori-ruangan` → hanya admin
- [ ] `PUT /kategori-ruangan/:id` → hanya admin
- [ ] Global error handling middleware di Express

---

### 4 · Frontend React — Halaman & Komponen

- [ ] Halaman Login: form username/email + password, simpan JWT ke localStorage
- [ ] Protected Route: redirect ke login jika tidak ada token
- [ ] Halaman Daftar Ruangan: grid 3 kolom (desktop), 2 kolom (tablet), list (mobile)
- [ ] Komponen RoomCard: tampilkan info ruangan
- [ ] Pagination sederhana: `page` & `perPage`, tombol prev/next
- [ ] Search bar: filter nama ruangan (debounce opsional)
- [ ] Tombol Tambah Ruangan (hanya muncul untuk admin)
- [ ] Modal/form Tambah Ruangan (admin only)
- [ ] Modal/form Edit Ruangan inline atau modal (admin only)
- [ ] Sembunyikan tombol aksi dengan overflow menu di mobile

---

### 5 · Validasi Form dengan Yup

- [ ] Install Yup + React Hook Form (atau Formik)
- [ ] Schema validasi login: username/email required, password min 6 char
- [ ] Schema validasi form ruangan: nama required, sesuaikan tipe data kolom tabel
- [ ] Tampilkan error message jelas di bawah setiap field
- [ ] Handle nullable vs mandatory sesuai struktur tabel DB

---

### 6 · Responsiveness

- [ ] Desktop (≥1024px): grid 3 kolom atau tabel luas
- [ ] Tablet (≥768px & <1024px): grid 2 kolom atau compact table
- [ ] Mobile (<768px): list vertikal, tombol aksi di overflow menu
- [ ] Test di browser resize atau DevTools device emulation

---

### 7 · Dokumentasi & README

- [ ] README: cara install (`npm install` frontend & backend)
- [ ] README: cara run dev (`npm run dev`, `node server.js` / `npm start`)
- [ ] README: daftar environment variables (`.env` example)
- [ ] README: daftar endpoint API lengkap dengan method & auth
- [ ] Dokumen arsitektur 1–2 halaman: struktur folder, flow RBAC, trade-offs
- [ ] ZIP atau link GitHub sebagai deliverable

---

### 8 · Testing & Polish

- [ ] Test flow: login sebagai admin → tambah/edit ruangan → berhasil
- [ ] Test flow: login sebagai user → tidak bisa POST/PUT → ditolak
- [ ] Test validasi Yup: coba submit form kosong, lihat pesan error
- [ ] Test responsive di 3 breakpoint
- [ ] Pastikan proyek bisa dijalankan fresh dari clone (`npm install` → run)

---

## Deliverables

1. Source code frontend (React) dan backend (Express) — ZIP / Link GitHub
2. README: cara menjalankan, env vars, endpoints
3. Sample data untuk quick start (seed/fixtures)
4. Dokumentasi singkat (1–2 halaman) tentang arsitektur dan trade-offs

---

## Endpoint API Ringkasan

| Method | Endpoint | Role |
|--------|----------|------|
| POST | `/auth/login` | Public |
| GET | `/kategori-ruangan` | Admin, User |
| GET | `/kategori-ruangan/:id` | Admin, User |
| POST | `/kategori-ruangan` | Admin only |
| PUT | `/kategori-ruangan/:id` | Admin only |
