/*
  Warnings:

  - The primary key for the `klinik` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `users` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `klinik_id` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `password` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `role` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `username` on the `users` table. All the data in the column will be lost.
  - Added the required column `kode_auth` to the `klinik` table without a default value. This is not possible if the table is not empty.
  - Added the required column `id_klinik` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `is_admin` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nama_lengkap` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `password_hash` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- CreateTable
CREATE TABLE "kelas_ruangan" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "id_klinik" TEXT NOT NULL,
    "nama_kelas" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "kelas_ruangan_id_klinik_fkey" FOREIGN KEY ("id_klinik") REFERENCES "klinik" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "kategori_ruangan" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "id_klinik" TEXT NOT NULL,
    "id_kelas_ruangan" TEXT NOT NULL,
    "jenis_kelamin" TEXT,
    "usia" TEXT,
    "penyakit" TEXT,
    "nama_ruangan" TEXT NOT NULL,
    "harga_ruangan" TEXT NOT NULL,
    "fasilitas_ruangan" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "kategori_ruangan_id_klinik_fkey" FOREIGN KEY ("id_klinik") REFERENCES "klinik" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "kategori_ruangan_id_kelas_ruangan_fkey" FOREIGN KEY ("id_kelas_ruangan") REFERENCES "kelas_ruangan" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_klinik" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nama" TEXT NOT NULL,
    "alamat" TEXT,
    "kode_auth" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);
INSERT INTO "new_klinik" ("created_at", "id", "nama", "updated_at") SELECT "created_at", "id", "nama", "updated_at" FROM "klinik";
DROP TABLE "klinik";
ALTER TABLE "new_klinik" RENAME TO "klinik";
CREATE TABLE "new_users" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "id_klinik" TEXT NOT NULL,
    "nama_lengkap" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "is_admin" BOOLEAN NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "users_id_klinik_fkey" FOREIGN KEY ("id_klinik") REFERENCES "klinik" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_users" ("created_at", "email", "id", "updated_at") SELECT "created_at", "email", "id", "updated_at" FROM "users";
DROP TABLE "users";
ALTER TABLE "new_users" RENAME TO "users";
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
