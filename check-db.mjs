const { createClient } = require('@neondatabase/serverless');
const { drizzle } = require('drizzle-orm/neon-http');
const { videos } = require('./src/db/schema.js');

const sql = createClient(process.env.DATABASE_URL);
const db = drizzle(sql);

async function main() {
  const result = await db.select().from(videos).orderBy(videos.createdAt).limit(5);
  console.log('Recent videos:');
  result.forEach(v => {
    console.log({
      uuid: v.uuid,
      status: v.status,
      prompt: v.prompt.substring(0, 30),
      model: v.model,
      createdAt: v.createdAt,
      completedAt: v.completedAt,
      errorMessage: v.errorMessage
    });
  });
}

main().catch(console.error);
