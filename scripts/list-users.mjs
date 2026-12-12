/**
 * List all users in the database
 */

import { db } from "../src/db/index.ts";
import { users } from "../src/db/schema.ts";

async function run() {
  try {
    console.log("\n🔍 Fetching all users from database...\n");

    const allUsers = await db.select().from(users);

    if (allUsers.length === 0) {
      console.log("❌ No users found in the database.");
      console.log("\n💡 You need to register first!");
      console.log("   1. Go to http://localhost:3000");
      console.log("   2. Click 'Sign in'");
      console.log("   3. Use Google OAuth or Magic Link to register");
      return;
    }

    console.log(`✅ Found ${allUsers.length} user(s):\n`);
    console.log("─".repeat(80));

    for (const user of allUsers) {
      console.log(`📧 Email: ${user.email}`);
      console.log(`   Name: ${user.name || 'Not set'}`);
      console.log(`   ID: ${user.id}`);
      console.log(`   Is Admin: ${user.isAdmin ? 'Yes' : 'No'}`);
      console.log(`   Email Verified: ${user.emailVerified ? 'Yes' : 'No'}`);
      console.log(`   Created: ${user.createdAt.toISOString().substring(0, 19)}`);
      console.log();
    }

    console.log("─".repeat(80));
    console.log(`Total: ${allUsers.length} user(s)\n`);

  } catch (error) {
    console.error("\n❌ Error:", error.message);
    console.error("\nStack trace:");
    console.error(error.stack);
    process.exit(1);
  }
}

run().then(() => {
  process.exit(0);
}).catch((error) => {
  console.error("\n❌ Fatal error:", error);
  process.exit(1);
});
