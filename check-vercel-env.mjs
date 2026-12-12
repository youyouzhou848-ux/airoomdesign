// 检查 Vercel 环境变量配置
// 在 Vercel 项目设置中运行此脚本

console.log('=== 环境变量检查 ===\n');

const requiredVars = [
  'BETTER_AUTH_SECRET',
  'GOOGLE_CLIENT_ID',
  'GOOGLE_CLIENT_SECRET',
  'NEXT_PUBLIC_APP_URL',
];

const optionalVars = [
  'STRIPE_API_KEY',
  'STRIPE_WEBHOOK_SECRET',
  'CREEM_API_KEY',
  'CREEM_WEBHOOK_SECRET',
  'RESEND_API_KEY',
  'RESEND_FROM',
  'DATABASE_URL',
  'EVOLINK_API_KEY',
];

console.log('必需变量:');
requiredVars.forEach(varName => {
  const value = process.env[varName];
  const status = value ? '✅' : '❌';
  const preview = value ? `${value.substring(0, 10)}...` : '未设置';
  console.log(`  ${status} ${varName}: ${preview}`);
});

console.log('\n可选变量:');
optionalVars.forEach(varName => {
  const value = process.env[varName];
  const status = value ? '✅' : '⚠️ ';
  const preview = value ? `${value.substring(0, 10)}...` : '未设置';
  console.log(`  ${status} ${varName}: ${preview}`);
});

console.log('\n=== 生产环境配置检查 ===\n');

const appUrl = process.env.NEXT_PUBLIC_APP_URL;
if (appUrl) {
  if (appUrl.includes('localhost')) {
    console.log('❌ NEXT_PUBLIC_APP_URL 仍设置为 localhost');
    console.log('   应该是: https://nanovideo.ai');
  } else if (appUrl.startsWith('https://')) {
    console.log(`✅ NEXT_PUBLIC_APP_URL: ${appUrl}`);
  } else {
    console.log(`⚠️  NEXT_PUBLIC_APP_URL: ${appUrl} (应该使用 https://)`);
  }
} else {
  console.log('❌ NEXT_PUBLIC_APP_URL 未设置');
}

console.log('\n=== 代理配置检查 ===\n');

const proxyUrl = process.env.HTTP_PROXY || process.env.HTTPS_PROXY;
if (proxyUrl) {
  console.log(`⚠️  检测到代理配置: ${proxyUrl}`);
  console.log('   生产环境不需要代理，建议删除 HTTP_PROXY 和 HTTPS_PROXY');
} else {
  console.log('✅ 未配置代理 (生产环境正确)');
}
