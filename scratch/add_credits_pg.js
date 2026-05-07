const { Client } = require("pg");
require("dotenv").config();

async function addCredits() {
  const email = process.argv[2];
  const amount = parseInt(process.argv[3], 10);

  if (!email || isNaN(amount)) {
    console.log("Usage: node add_credits_pg.js <email> <amount>");
    process.exit(1);
  }

  const client = new Client({
    connectionString: process.env.DIRECT_URL || process.env.DATABASE_URL,
    ssl: {
      rejectUnauthorized: false
    }
  });

  try {
    await client.connect();
    // Prisma table names are often quoted if they have uppercase letters
    const res = await client.query(
      'UPDATE "User" SET credits = credits + $1 WHERE email = $2 RETURNING credits',
      [amount, email]
    );

    if (res.rows.length > 0) {
      console.log(`✅ Success! Added ${amount} credits to ${email}.`);
      console.log(`New Balance: ${res.rows[0].credits}`);
    } else {
      console.log(`❌ User with email ${email} not found.`);
    }
  } catch (error) {
    console.error("❌ Error:", error.message);
  } finally {
    await client.end();
  }
}

addCredits();
