import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const databaseUrl = process.env.DATABASE_URL ?? "file:./prisma/dev.db";
const adapter = new PrismaBetterSqlite3({ url: databaseUrl });

const prisma = new PrismaClient({
  adapter,
});

async function seed() {
  const klinik = await prisma.klinik.upsert({
    where: { id: 1 },
    update: {
      nama: "Klinik Utama",
    },
    create: {
      id: 1,
      nama: "Klinik Utama",
    },
  });

  const adminPassword = await bcrypt.hash("admin123", 10);
  const userPassword = await bcrypt.hash("user123", 10);

  await prisma.user.upsert({
    where: { username: "admin" },
    update: {
      email: "admin@medeva.test",
      password: adminPassword,
      role: "admin",
      klinikId: klinik.id,
    },
    create: {
      username: "admin",
      email: "admin@medeva.test",
      password: adminPassword,
      role: "admin",
      klinikId: klinik.id,
    },
  });

  await prisma.user.upsert({
    where: { username: "user" },
    update: {
      email: "user@medeva.test",
      password: userPassword,
      role: "user",
      klinikId: klinik.id,
    },
    create: {
      username: "user",
      email: "user@medeva.test",
      password: userPassword,
      role: "user",
      klinikId: klinik.id,
    },
  });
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
