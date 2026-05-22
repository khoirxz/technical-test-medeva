import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const databaseUrl = process.env.DATABASE_URL ?? "file:./prisma/dev.db";
const adapter = new PrismaBetterSqlite3({ url: databaseUrl });
const prisma = new PrismaClient({ adapter });

const klinikFixture = {
  id: "550e8400-e29b-41d4-a716-446655440000",
  nama: "Klinik Medeva Utama",
  alamat: "Jl. Sudirman No. 1, Jakarta",
  kodeAuth: "MED001",
};

const userFixtures = [
  {
    id: "550e8400-e29b-41d4-a716-446655440001",
    namaLengkap: "Admin Medeva",
    email: "admin@medeva.test",
    password: "admin123",
    isAdmin: true,
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440002",
    namaLengkap: "User Medeva",
    email: "user@medeva.test",
    password: "user123",
    isAdmin: false,
  },
];

const kelasRuanganFixtures = [
  {
    id: "550e8400-e29b-41d4-a716-446655440010",
    namaKelas: "VVIP",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440011",
    namaKelas: "VIP",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440012",
    namaKelas: "Kelas 1",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440013",
    namaKelas: "Kelas 2",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440014",
    namaKelas: "Kelas 3",
  },
];

const kategoriRuanganFixtures = [
  {
    id: "550e8400-e29b-41d4-a716-446655440020",
    kelasRuanganId: "550e8400-e29b-41d4-a716-446655440010",
    jenisKelamin: "Laki-laki",
    usia: "Dewasa",
    penyakit: "Jantung",
    namaRuangan: "Ruang VVIP A",
    hargaRuangan: "5.000.000",
    fasilitasRuangan: ["AC", "TV", "Kamar Mandi Dalam", "Wifi", "Sofa", "Kulkas"],
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440021",
    kelasRuanganId: "550e8400-e29b-41d4-a716-446655440010",
    jenisKelamin: "Perempuan",
    usia: "Dewasa",
    penyakit: "Stroke",
    namaRuangan: "Ruang VVIP B",
    hargaRuangan: "5.000.000",
    fasilitasRuangan: ["AC", "TV", "Kamar Mandi Dalam", "Wifi", "Sofa", "Kulkas"],
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440022",
    kelasRuanganId: "550e8400-e29b-41d4-a716-446655440011",
    jenisKelamin: "Laki-laki",
    usia: "Anak",
    penyakit: "Demam Berdarah",
    namaRuangan: "Ruang VIP Anak A",
    hargaRuangan: "3.500.000",
    fasilitasRuangan: ["AC", "TV", "Kamar Mandi Dalam", "Wifi"],
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440023",
    kelasRuanganId: "550e8400-e29b-41d4-a716-446655440011",
    jenisKelamin: "Perempuan",
    usia: "Dewasa",
    penyakit: "Diabetes",
    namaRuangan: "Ruang VIP B",
    hargaRuangan: "3.500.000",
    fasilitasRuangan: ["AC", "TV", "Kamar Mandi Dalam", "Wifi"],
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440024",
    kelasRuanganId: "550e8400-e29b-41d4-a716-446655440012",
    jenisKelamin: "Laki-laki",
    usia: "Dewasa",
    penyakit: "Hipertensi",
    namaRuangan: "Ruang Kelas 1 A",
    hargaRuangan: "1.500.000",
    fasilitasRuangan: ["AC", "TV", "Kamar Mandi Dalam"],
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440025",
    kelasRuanganId: "550e8400-e29b-41d4-a716-446655440012",
    jenisKelamin: "Perempuan",
    usia: "Anak",
    penyakit: "Asma",
    namaRuangan: "Ruang Kelas 1 Anak B",
    hargaRuangan: "1.500.000",
    fasilitasRuangan: ["AC", "TV", "Kamar Mandi Dalam"],
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440026",
    kelasRuanganId: "550e8400-e29b-41d4-a716-446655440013",
    jenisKelamin: "Laki-laki",
    usia: "Dewasa",
    penyakit: "Flu",
    namaRuangan: "Ruang Kelas 2 A",
    hargaRuangan: "750.000",
    fasilitasRuangan: ["AC", "TV"],
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440027",
    kelasRuanganId: "550e8400-e29b-41d4-a716-446655440013",
    jenisKelamin: "Perempuan",
    usia: "Dewasa",
    penyakit: "Gastritis",
    namaRuangan: "Ruang Kelas 2 B",
    hargaRuangan: "750.000",
    fasilitasRuangan: ["AC", "TV"],
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440028",
    kelasRuanganId: "550e8400-e29b-41d4-a716-446655440014",
    jenisKelamin: "Laki-laki",
    usia: "Lansia",
    penyakit: "Observasi Umum",
    namaRuangan: "Ruang Kelas 3 Lansia A",
    hargaRuangan: "350.000",
    fasilitasRuangan: ["Kipas Angin", "Lemari"],
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440029",
    kelasRuanganId: "550e8400-e29b-41d4-a716-446655440014",
    jenisKelamin: "Perempuan",
    usia: "Dewasa",
    penyakit: "Rawat Umum",
    namaRuangan: "Ruang Kelas 3 B",
    hargaRuangan: "350.000",
    fasilitasRuangan: ["Kipas Angin", "Lemari"],
  },
];

async function seedKlinik() {
  return prisma.klinik.upsert({
    where: { id: klinikFixture.id },
    update: {
      nama: klinikFixture.nama,
      alamat: klinikFixture.alamat,
      kodeAuth: klinikFixture.kodeAuth,
    },
    create: klinikFixture,
  });
}

async function seedUsers(klinikId: string) {
  for (const user of userFixtures) {
    const passwordHash = await bcrypt.hash(user.password, 10);

    await prisma.user.upsert({
      where: { email: user.email },
      update: {
        klinikId,
        namaLengkap: user.namaLengkap,
        passwordHash,
        isAdmin: user.isAdmin,
      },
      create: {
        id: user.id,
        klinikId,
        namaLengkap: user.namaLengkap,
        email: user.email,
        passwordHash,
        isAdmin: user.isAdmin,
      },
    });
  }
}

async function seedKelasRuangan(klinikId: string) {
  for (const kelasRuangan of kelasRuanganFixtures) {
    await prisma.kelasRuangan.upsert({
      where: { id: kelasRuangan.id },
      update: {
        klinikId,
        namaKelas: kelasRuangan.namaKelas,
        isActive: true,
      },
      create: {
        id: kelasRuangan.id,
        klinikId,
        namaKelas: kelasRuangan.namaKelas,
        isActive: true,
      },
    });
  }
}

async function seedKategoriRuangan(klinikId: string) {
  for (const kategoriRuangan of kategoriRuanganFixtures) {
    await prisma.kategoriRuangan.upsert({
      where: { id: kategoriRuangan.id },
      update: {
        klinikId,
        kelasRuanganId: kategoriRuangan.kelasRuanganId,
        jenisKelamin: kategoriRuangan.jenisKelamin,
        usia: kategoriRuangan.usia,
        penyakit: kategoriRuangan.penyakit,
        namaRuangan: kategoriRuangan.namaRuangan,
        hargaRuangan: kategoriRuangan.hargaRuangan,
        fasilitasRuangan: JSON.stringify(kategoriRuangan.fasilitasRuangan),
        isActive: true,
      },
      create: {
        id: kategoriRuangan.id,
        klinikId,
        kelasRuanganId: kategoriRuangan.kelasRuanganId,
        jenisKelamin: kategoriRuangan.jenisKelamin,
        usia: kategoriRuangan.usia,
        penyakit: kategoriRuangan.penyakit,
        namaRuangan: kategoriRuangan.namaRuangan,
        hargaRuangan: kategoriRuangan.hargaRuangan,
        fasilitasRuangan: JSON.stringify(kategoriRuangan.fasilitasRuangan),
        isActive: true,
      },
    });
  }
}

async function seed() {
  const klinik = await seedKlinik();

  await seedUsers(klinik.id);
  await seedKelasRuangan(klinik.id);
  await seedKategoriRuangan(klinik.id);

  console.log("Seed database berhasil dijalankan");
}

seed()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
