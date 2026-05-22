# Skema Database

Sumber: `Copy of room-category-design.sql`

## Ikhtisar

Database SQLite dikelola oleh Prisma ORM (v7.8.0) dengan adapter `@prisma/adapter-better-sqlite3`. Semua tabel menggunakan **UUID sebagai primary key** (`uuid`) dan **snake_case untuk nama kolom**. Skema ini mendukung sistem multi-klinik, di mana setiap data terkait dengan satu `klinik`.

---

## Tabel

### 1. `klinik` — Data Master Klinik

| Kolom | Tipe | Boleh Kosong | Keterangan |
|-------|------|--------------|------------|
| `id` | uuid | Tidak | Primary Key |
| `nama` | varchar(50) | Tidak | Nama klinik |
| `alamat` | varchar(100) | Ya | Alamat klinik |
| `kode_auth` | varchar(20) | Tidak | Kode autentikasi / identitas klinik |
| `created_at` | timestamp | Tidak | Otomatis terisi saat dibuat |
| `updated_at` | timestamp | Tidak | Otomatis terisi saat diubah |

**Relasi:** Satu klinik memiliki banyak `users`, `kelas_ruangan`, dan `kategori_ruangan`.

---

### 2. `users` — Pengguna Sistem

| Kolom | Tipe | Boleh Kosong | Keterangan |
|-------|------|--------------|------------|
| `id` | uuid | Tidak | Primary Key |
| `id_klinik` | uuid | Tidak | FK → `klinik.id` |
| `nama_lengkap` | varchar(40) | Tidak | Nama lengkap pengguna |
| `email` | varchar(30) | Tidak | Kredensial login (unik) |
| `password_hash` | varchar(255) | Tidak | Password yang sudah di-hash dengan bcrypt |
| `is_admin` | bool | Tidak | `true` = admin, `false` = pengguna biasa |
| `created_at` | timestamp | Tidak | |
| `updated_at` | timestamp | Tidak | |

**Catatan desain:** Peran pengguna menggunakan boolean (`is_admin`), bukan enum. Ini menyederhanakan skema, tetapi membatasi fleksibilitas jika nanti diperlukan peran tambahan.

---

### 3. `kelas_ruangan` — Data Master Kelas Ruangan

| Kolom | Tipe | Boleh Kosong | Keterangan |
|-------|------|--------------|------------|
| `id` | uuid | Tidak | Primary Key |
| `id_klinik` | uuid | Tidak | FK → `klinik.id` |
| `nama_kelas` | varchar(40) | Tidak | Contoh: "VVIP", "VIP", "Kelas 1" |
| `is_active` | bool | DEFAULT `true` | Penanda aktif/tidak aktif (soft-delete) |
| `created_at` | timestamp | Tidak | |
| `updated_at` | timestamp | Tidak | |

---

### 4. `kategori_ruangan` — Kategori Ruangan (Entitas Utama)

| Kolom | Tipe | Boleh Kosong | Keterangan |
|-------|------|--------------|------------|
| `id` | uuid | Tidak | Primary Key |
| `id_klinik` | uuid | Tidak | FK → `klinik.id` |
| `id_kelas_ruangan` | uuid | Tidak | FK → `kelas_ruangan.id` |
| `jenis_kelamin` | varchar(20) | Ya | Kategori jenis kelamin pasien |
| `usia` | varchar(20) | Ya | Kelompok usia |
| `penyakit` | varchar(100) | Ya | Penyakit / kondisi |
| `nama_ruangan` | varchar(100) | Tidak | Nama tampilan ruangan |
| `harga_ruangan` | varchar(100) | Tidak | Harga (disimpan sebagai string) |
| `fasilitas_ruangan` | jsonb | Ya | Daftar fasilitas dalam format JSON |
| `is_active` | bool | DEFAULT `true` | Penanda aktif/tidak aktif (soft-delete) |
| `created_at` | timestamp | Tidak | |
| `updated_at` | timestamp | Tidak | |

**Catatan desain:** Kolom `harga_ruangan` bertipe `varchar`, bukan angka. Ini mempertahankan format tampilan (misalnya "1.500.000"), tetapi mencegah operasi aritmatika langsung di database.

---

## Relasi Antar Tabel

```
┌─────────────┐     ┌──────────────┐     ┌──────────────────┐
│   klinik    │────▶│ kelas_ruangan│────▶│ kategori_ruangan │
│  (1 klinik) │     │ (kelas ruang)│     │  (kategori ruang)│
└──────┬──────┘     └──────────────┘     └──────────────────┘
       │
       ▼
┌─────────────┐
│    users    │
│ (pengguna)  │
└─────────────┘
```

Semua foreign key menggunakan `ON DELETE RESTRICT` / `ON UPDATE CASCADE`.

---

## Pemetaan Prisma

| Tabel SQL | Model Prisma | Keterangan |
|-----------|--------------|------------|
| `klinik` | `Klinik` | Field camelCase (`kodeAuth`), kolom DB snake_case via `@map` |
| `users` | `User` | `namaLengkap`, `passwordHash`, `isAdmin` dipetakan ke snake_case |
| `kelas_ruangan` | `KelasRuangan` | `namaKelas`, `isActive` |
| `kategori_ruangan` | `KategoriRuangan` | `jenisKelamin`, `namaRuangan`, `hargaRuangan`, `fasilitasRuangan` |

**Karakteristik Prisma dengan SQLite:**
- `@db.VarChar(N)` tidak didukung oleh konektor SQLite; Prisma menganggap semua `String` sebagai `TEXT`.
- `@default(uuid())` menghasilkan UUID v4 di sisi aplikasi (Prisma Client), bukan oleh database.
- `@default(now())` dan `@updatedAt` dikelola oleh Prisma, bukan trigger SQLite.

---

## Data Awal (Seed)

Menjalankan `npx prisma db seed` akan membuat:
- **1 Klinik:** "Klinik Medeva Utama"
- **2 Pengguna:** `admin@medeva.test` (admin) / `user@medeva.test` (pengguna biasa)
- **4 Kelas Ruangan:** VVIP, VIP, Kelas 1, Kelas 2
- **8 Kategori Ruangan:** 2 ruangan per kelas, dengan variasi jenis kelamin, usia, dan penyakit
