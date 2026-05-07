const { PrismaClient } = require("@prisma/client");
require("dotenv").config();

// Prisma 7 setup
const prisma = new PrismaClient();

async function addCredits() {
  const email = process.argv[2];
  const amount = parseInt(process.argv[3], 10);

  if (!email || isNaN(amount)) {
    console.log("Usage: node add_credits.js <email> <amount>");
    process.exit(1);
  }

  try {
    const user = await prisma.user.update({
      where: { email },
      data: {
        credits: {
          increment: amount,
        },
      },
    });
    console.log(`✅ Success! Added ${amount} credits to ${email}.`);
    console.log(`New Balance: ${user.credits}`);
  } catch (error) {
    console.error("❌ Error:", error.message);
  } finally {
    await prisma.$disconnect();
  }
}

addCredits();
