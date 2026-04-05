import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Health'];

async function main() {
  console.log("Seeding...");

  // 🔥 CREATE USERS
  const users = [];

  for (let i = 1; i <= 50; i++) {
    const role = i <= 5 ? 'ADMIN' : 'ANALYST';

    const user = await prisma.user.create({
      data: {
        name: `User ${i}`,
        email: `user${i}@test.com`,
        password: await bcrypt.hash('123456', 10),
        role
      }
    });

    users.push(user);
  }

  console.log("Users created");

  // 🔥 CREATE RECORDS
  for (let i = 0; i < 300; i++) {
    const randomUser = users[Math.floor(Math.random() * users.length)];

    const type = Math.random() > 0.5 ? 'income' : 'expense';

    await prisma.record.create({
      data: {
        amount: Math.floor(Math.random() * 5000) + 100,
        type,
        category: categories[Math.floor(Math.random() * categories.length)],
        date: new Date(),
        userId: randomUser.id
      }
    });
  }

  console.log("Records created");
}

main()
  .then(() => {
    console.log("Seeding done");
    prisma.$disconnect();
  })
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
  });