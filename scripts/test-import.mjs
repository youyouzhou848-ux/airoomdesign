console.log("=== Test script starting ===");
console.log("NODE_ENV:", process.env.NODE_ENV);
console.log("DATABASE_URL:", process.env.DATABASE_URL ? "Set" : "Not set");

try {
  console.log("Attempting to import db...");
  const { db } = await import("../src/db/index.js");
  console.log("DB imported successfully");

  const { videos } = await import("../src/db/schema.js");
  console.log("Schema imported successfully");

  const { eq } = await import("drizzle-orm");
  console.log("Drizzle imported successfully");

  console.log("\n=== Test completed successfully ===\n");
} catch (error) {
  console.error("\n=== Test failed ===");
  console.error("Error:", error.message);
  console.error("Stack:", error.stack);
  process.exit(1);
}
