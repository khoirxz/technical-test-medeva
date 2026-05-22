# Technical Test — Room Category Management (React + Express)

> **Stack**: React + Vite · Express.js · Tailwind CSS · JWT · Yup  
> **Rubrik**: Kode & Struktur · RBAC · Yup & UX Error · Responsive · Dokumentasi (masing-masing 0–5)

---

## Ringkasan

Bangun aplikasi **Room Category Management** dengan:

- **RBAC**: Admin → GET/POST/PUT; User → GET only
- **JWT Auth**: Semua endpoint sensitif diproteksi middleware
- **Validasi Yup**: Form kategori ruangan & kelas ruangan dengan pesan error yang jelas
- **Responsive**: 2 kolom (desktop ≥768px) → list vertikal (mobile <768px)
- **Pagination & Search** di halaman daftar ruangan dan kelas ruangan

---

## Todo-List

### 1 · Setup & Struktur Proyek

- [x] Init repo — npm workspaces monorepo: `shared/`, `frontend/` (React+Vite), `backend/` (Express)
- [x] Setup folder struktur frontend: `components/`, `hooks/`, `services/`, `utils/`, `pages/`
- [x] Setup folder struktur backend: `routes/`, `controllers/`, `services/`, `middlewares/`
- [x] Konfigurasi Vite proxy ke Express (`vite.config.js` → `server.proxy`)
- [x] Setup Tailwind CSS v4 di frontend (via `@tailwindcss/vite`)
- [x] Buat file `.env` untuk `JWT_SECRET` dan port backend
- [x] Setup shadcn/ui (base-nova style) dengan komponen: Button, Tabs, Label, Checkbox, RadioGroup, Command, Popover

---

### 2 · Database & Seed Data

- [x] Pilih database: SQLite (via Prisma ORM)
- [x] Buat schema tabel: `users`, `klinik`, `kelas_ruangan`, `kategori_ruangan`
- [x] Tabel `kategori_ruangan` memiliki field: namaRuangan, kelasRuanganId, jumlahKamar (Int), hargaRuangan (varchar), jenisKelamin, usia, penyakit, fasilitasRuangan (comma-separated), isActive
- [x] Buat tabel master: `klinik` dan `kelas_ruangan`
- [x] Buat seeders/fixtures untuk data awal (klinik, 2 user, kelas ruangan, kategori ruangan)
- [x] Seed 2 user: satu `isAdmin=true` (admin), satu `isAdmin=false` (user)

---

### 3 · Backend Express — Auth & RBAC

- [x] `POST /auth/login` — validasi kredensial, return JWT access token (menerima klinikId + email + password)
- [x] Middleware `verifyToken`: decode JWT, attach user ke `req`
- [x] Middleware `checkAdmin`: tolak jika `isAdmin !== true`
- [x] `GET /kategori-ruangan` — pagination + search + status filter (admin & user)
- [x] `GET /kategori-ruangan/:id` — admin & user
- [x] `POST /kategori-ruangan` — admin only, Yup validation
- [x] `PUT /kategori-ruangan/:id` — admin only, Yup validation
- [x] `GET /kelas-ruangan` — pagination + search + status filter (admin & user)
- [x] `GET /kelas-ruangan/:id` — admin & user
- [x] `POST /kelas-ruangan` — admin only, Yup validation
- [x] `PUT /kelas-ruangan/:id` — admin only, Yup validation (termasuk toggle isActive)
- [x] Global error handling middleware di Express
- [x] `getParamId()` helper untuk Express 5 `req.params.id` typing

---

### 4 · Frontend React — Halaman & Komponen

- [x] Halaman Login: layout terpisah, kirim klinikId + email + password, simpan token ke Zustand + localStorage
- [x] Login hook (`useLogin.ts`): React Query `useMutation` + Zustand setAuth + navigate
- [x] Protected Route: redirect ke `/login` jika tidak ada token
- [x] Halaman Daftar Kategori Ruangan (`/kategori-ruangan`): sidebar list + form panel, pagination, search, status filter tabs, CRUD
- [x] Halaman Daftar Kelas Ruangan (`/kelas-ruangan`): sidebar list + form panel, pagination, search, status filter tabs, CRUD
- [x] Komponen RoomCard: tampilkan info ruangan lengkap
- [x] Komponen KelasForm: controlled form dengan Yup validation
- [x] Komponen RoomForm: controlled form dengan Yup validation, fasilitas checkboxes, radio buttons, CommandDialog pemilih kelas
- [x] Pagination: tombol prev/next + halaman info
- [x] Search bar: filter nama (reset page ke 1)
- [x] Tombol Tambah (hanya untuk admin) — toggle `showForm` state
- [x] Form Tambah/Edit Kategori Ruangan (admin only) — panel form dengan `RoomForm` sub-component + `key` re-mount
- [x] Form Tambah/Edit Kelas Ruangan (admin only) — panel form dengan `KelasForm` sub-component + `key` re-mount
- [x] Sidebar navigasi dengan Popover: "Rawat Inap" → Pengaturan Ruangan / Pengaturan Kelas
- [x] Toggle status Aktif/Nonaktif dari form panel (admin only)
- [ ] Sembunyikan tombol aksi dengan overflow menu di mobile

---

### 5 · Validasi Form dengan Yup

- [x] Install Yup (backend + frontend)
- [x] Schema validasi backend: create/update kategori ruangan & kelas ruangan
- [x] Schema validasi frontend form ruangan (`kategoriFormSchema`): namaRuangan, kelasRuanganId, jumlahKamar, hargaRuangan
- [x] Schema validasi frontend form kelas (`kelasFormSchema`): namaKelas
- [x] Tampilkan error message jelas di bawah setiap field (frontend)
- [x] Handle nullable vs mandatory sesuai struktur tabel DB
- [x] Schema validasi login di frontend (`loginSchema`): klinikId required, email required + valid format, password min 6 karakter

---

### 6 · Responsiveness

- [x] Desktop (≥768px): grid 2 kolom — sidebar list (4/12) + form panel (8/12)
- [x] Tablet (≥768px & <1024px): grid 2 kolom atau compact table
- [x] Mobile (<768px): stack vertikal (col-span-12) — list lalu form
- [x] Mobile overflow menu untuk tombol aksi
- [x] Test di browser resize atau DevTools device emulation

---

### 7 · Dokumentasi & README

- [ ] README: cara install (`npm install` from root)
- [ ] README: cara run dev (`npm run dev`)
- [ ] README: daftar environment variables (`.env.example`)
- [ ] README: daftar endpoint API lengkap dengan method & auth
- [ ] Dokumen arsitektur 1–2 halaman: struktur folder, flow RBAC, trade-offs

---

### 8 · Testing & Polish

- [ ] Test flow: login sebagai admin → tambah/edit kategori ruangan → berhasil
- [ ] Test flow: login sebagai user → tidak bisa POST/PUT → ditolak
- [ ] Test validasi Yup: coba submit form kosong, lihat pesan error
- [ ] Test responsive di 3 breakpoint
- [ ] Pastikan proyek bisa dijalankan fresh dari clone (`npm install` → run)

---

## Deliverables

1. Source code — npm workspaces monorepo (shared/, frontend/, backend/)
2. README: cara menjalankan, env vars, endpoints
3. Sample data untuk quick start (seed/fixtures via `npx prisma db seed`)
4. Dokumentasi singkat (1–2 halaman) tentang arsitektur dan trade-offs

---

## Endpoint API Ringkasan

| Method | Endpoint                | Role        |
| ------ | ----------------------- | ----------- |
| POST   | `/auth/login`           | Public      |
| GET    | `/kategori-ruangan`     | Admin, User |
| GET    | `/kategori-ruangan/:id` | Admin, User |
| POST   | `/kategori-ruangan`     | Admin only  |
| PUT    | `/kategori-ruangan/:id` | Admin only  |
| GET    | `/kelas-ruangan`        | Admin, User |
| GET    | `/kelas-ruangan/:id`    | Admin, User |
| POST   | `/kelas-ruangan`        | Admin only  |
| PUT    | `/kelas-ruangan/:id`    | Admin only  |
