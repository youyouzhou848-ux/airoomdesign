// 检查环境变量配置
import dotenv from 'dotenv';

console.log('=== 环境变量检查 ===\n');

// 加载 .env.local
dotenv.config({ path: '.env.local' });

const checkEnv = (name, showLength = true, showPrefix = true) => {
  const value = process.env[name];
  const exists = !!value;

  console.log(`${name}:`);
  console.log(`  ✓ 已设置: ${exists}`);
  if (exists && showLength) {
    console.log(`  长度: ${value.length} 字符`);
  }
  if (exists && showPrefix) {
    console.log(`  前缀: ${value.substring(0, 15)}...`);
  }
  console.log('');
};

// 关键环境变量
checkEnv('DATABASE_URL');
checkEnv('EVOLINK_API_KEY');
checkEnv('AI_CALLBACK_URL');
checkEnv('CALLBACK_HMAC_SECRET', false, false);
checkEnv('STORAGE_ENDPOINT');
checkEnv('STORAGE_ACCESS_KEY', false, false);
checkEnv('STORAGE_BUCKET');

console.log('\n=== 检查完成 ===');
console.log('\n如果所有环境变量都正确显示，请重启服务器：');
console.log('  pnpm dev');
console.log('\n然后尝试生成视频，查看控制台日志输出。');
