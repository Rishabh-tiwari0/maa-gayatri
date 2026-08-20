import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { doctors } from "../src/data/doctors";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("ChangeMe123!", 10);
  await prisma.adminUser.upsert({
    where: { email: "admin@maagayatrihospital.com" },
    update: {},
    create: { email: "admin@maagayatrihospital.com", password: passwordHash },
  });

  for (const doc of doctors) {
    await prisma.doctor.upsert({
      where: { id: doc.id },
      update: {},
      create: {
        id: doc.id,
        name: doc.name,
        specialization: doc.specialization,
        contact: doc.contact,
        availability: doc.availability,
        photoUrl: doc.photoUrl,
        bio: doc.bio,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
