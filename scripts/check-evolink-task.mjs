/**
 * Check Evolink task status by task ID
 * Usage: node scripts/check-evolink-task.mjs <taskId>
 */

const taskId = process.argv[2];

if (!taskId) {
  console.error("❌ Usage: node scripts/check-evolink-task.mjs <taskId>");
  console.error("   Example: node scripts/check-evolink-task.mjs <task-id-from-video>");
  process.exit(1);
}

const apiKey = process.env.EVOLINK_API_KEY;

if (!apiKey) {
  console.error("❌ EVOLINK_API_KEY not found in .env.local");
  process.exit(1);
}

async function checkTask() {
  try {
    console.log(`\n🔍 Checking Evolink task: ${taskId}\n`);

    const response = await fetch(`https://api.evolink.ai/v1/videos/generations/${taskId}`, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
      },
    });

    console.log(`Status Code: ${response.status}\n`);

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`❌ API Error (${response.status}):`);
      console.error(errorText);
      return;
    }

    const data = await response.json();

    console.log("📊 Task Details:");
    console.log("─".repeat(80));
    console.log(`ID: ${data.id}`);
    console.log(`Status: ${data.status}`);
    console.log(`Progress: ${data.progress || 0}%`);
    console.log(`Created: ${data.created_at}`);

    if (data.data?.video_url) {
      console.log(`\n✅ Video URL: ${data.data.video_url}`);
    }

    if (data.data?.thumbnail_url) {
      console.log(`🖼️  Thumbnail: ${data.data.thumbnail_url}`);
    }

    if (data.error) {
      console.log(`\n❌ Error: ${JSON.stringify(data.error, null, 2)}`);
    }

    if (data.task_info) {
      console.log(`\nℹ️  Task Info:`);
      console.log(JSON.stringify(data.task_info, null, 2));
    }

    console.log("\n" + "─".repeat(80));

    // Status explanation
    const statusMap = {
      'pending': '⏳ Task is pending, waiting to be processed',
      'processing': '⚙️ Task is being processed',
      'completed': '✅ Task completed successfully',
      'failed': '❌ Task failed',
      'cancelled': '🚫 Task was cancelled',
    };

    console.log(`\n${statusMap[data.status] || data.status}`);

  } catch (error) {
    console.error("\n❌ Error:", error.message);
    console.error("\nStack trace:");
    console.error(error.stack);
  }
}

checkTask().then(() => {
  console.log("\n✨ Done!");
  process.exit(0);
}).catch((error) => {
  console.error("\n❌ Fatal error:", error);
  process.exit(1);
});
