/**
 * Simple script to add credits to a user
 * Usage: node scripts/add-credits-simple.mjs <email> <credits>
 */

const email = process.argv[2];
const creditsAmount = parseInt(process.argv[3], 10);

if (!email || isNaN(creditsAmount)) {
  console.error("❌ Usage: node scripts/add-credits-simple.mjs <email> <credits>");
  console.error("   Example: node scripts/add-credits-simple.mjs user@example.com 100");
  process.exit(1);
}

import { db } from "../src/db/index.ts";
import { users, creditPackages, creditTransactions } from "../src/db/schema.ts";
import { eq } from "drizzle-orm";
import { nanoid } from "nanoid";

async function run() {
  try {
    console.log(`\n🔍 Looking for user: ${email}...`);

    // 1. Find user
    const userList = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (userList.length === 0) {
      console.log(`❌ User not found: ${email}`);
      console.log(`\n💡 Tip: Make sure you have registered this account first!`);
      process.exit(1);
      return;
    }

    const user = userList[0];
    console.log(`✅ Found user: ${user.email}`);
    console.log(`   User ID: ${user.id}`);
    console.log(`   Name: ${user.name || 'Not set'}`);
    console.log(`   Is Admin: ${user.isAdmin ? 'Yes' : 'No'}`);

    // 2. Calculate expiration (365 days)
    const expiredAt = new Date();
    expiredAt.setDate(expiredAt.getDate() + 365);

    // 3. Create credit package
    const orderNo = `ADMIN_${Date.now()}`;
    console.log(`\n📦 Creating credit package...`);
    console.log(`   Amount: ${creditsAmount} credits`);
    console.log(`   Expires: ${expiredAt.toISOString().substring(0, 10)}`);
    console.log(`   Order No: ${orderNo}`);

    const [pkgResult] = await db
      .insert(creditPackages)
      .values({
        userId: user.id,
        initialCredits: creditsAmount,
        remainingCredits: creditsAmount,
        frozenCredits: 0,
        transType: "SYSTEM_ADJUST",
        orderNo,
        status: "ACTIVE",
        expiredAt,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning({ id: creditPackages.id });

    if (!pkgResult) {
      console.log("❌ Failed to create credit package");
      process.exit(1);
      return;
    }

    console.log(`✅ Package created: ID ${pkgResult.id}`);

    // 4. Calculate total balance
    const allPackages = await db
      .select()
      .from(creditPackages)
      .where(eq(creditPackages.userId, user.id));

    const totalBalance = allPackages.reduce((sum, pkg) => sum + pkg.remainingCredits, 0);

    // 5. Record transaction
    const transNo = `TXN${Date.now()}${nanoid(6).toUpperCase()}`;
    await db.insert(creditTransactions).values({
      transNo,
      userId: user.id,
      transType: "SYSTEM_ADJUST",
      credits: creditsAmount,
      balanceAfter: totalBalance,
      packageId: pkgResult.id,
      orderNo,
      remark: "New user bonus",
      createdAt: new Date(),
    });

    console.log(`\n✅ Successfully added ${creditsAmount} credits to ${email}`);
    console.log(`\n📊 Current Balance: ${totalBalance} credits`);
    console.log(`   Transaction ID: ${transNo}`);
    console.log(`\n🎉 You can now generate videos!`);

  } catch (error) {
    console.error("\n❌ Error:", error.message);
    console.error("\nStack trace:");
    console.error(error.stack);
    process.exit(1);
  }
}

run().then(() => {
  console.log("\n✨ Done!");
  process.exit(0);
}).catch((error) => {
  console.error("\n❌ Fatal error:", error);
  process.exit(1);
});
