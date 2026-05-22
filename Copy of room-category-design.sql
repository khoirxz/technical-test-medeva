CREATE TABLE `klinik` (
  `id` uuid PRIMARY KEY NOT NULL,
  `nama` varchar(50) NOT NULL,
  `alamat` varchar(100),
  `kode_auth` varchar(20) NOT NULL,
  `created_at` timestamp NOT NULL,
  `updated_at` timestamp NOT NULL
);

CREATE TABLE `users` (
  `id` uuid PRIMARY KEY NOT NULL,
  `id_klinik` uuid NOT NULL,
  `nama_lengkap` varchar(40) NOT NULL,
  `email` varchar(30) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `is_admin` bool NOT NULL,
  `created_at` timestamp NOT NULL,
  `updated_at` timestamp NOT NULL
);

CREATE TABLE `kelas_ruangan` (
  `id` uuid PRIMARY KEY NOT NULL,
  `id_klinik` uuid NOT NULL,
  `nama_kelas` varchar(40) NOT NULL,
  `is_active` bool DEFAULT true,
  `created_at` timestamp NOT NULL,
  `updated_at` timestamp NOT NULL
);

CREATE TABLE `kategori_ruangan` (
  `id` uuid PRIMARY KEY NOT NULL,
  `id_klinik` uuid NOT NULL,
  `id_kelas_ruangan` uuid NOT NULL,
  `jenis_kelamin` varchar(20),
  `usia` varchar(20),
  `penyakit` varchar(100),
  `nama_ruangan` varchar(100) NOT NULL,
  `harga_ruangan` varchar(100) NOT NULL,
  `fasilitas_ruangan` jsonb,
  `is_active` bool DEFAULT true,
  `created_at` timestamp NOT NULL,
  `updated_at` timestamp NOT NULL
);

ALTER TABLE `users` ADD FOREIGN KEY (`id_klinik`) REFERENCES `klinik` (`id`);

ALTER TABLE `kelas_ruangan` ADD FOREIGN KEY (`id_klinik`) REFERENCES `klinik` (`id`);

ALTER TABLE `kategori_ruangan` ADD FOREIGN KEY (`id_klinik`) REFERENCES `klinik` (`id`);

ALTER TABLE `kategori_ruangan` ADD FOREIGN KEY (`id_kelas_ruangan`) REFERENCES `kelas_ruangan` (`id`);
