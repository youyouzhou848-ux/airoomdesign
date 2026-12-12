# Google OAuth Setup Guide (China)

## 🚀 Quick Start

### Option 1: Windows (推荐 - Easiest)

双击运行文件：
```
dev-with-proxy.bat
```

### Option 2: PowerShell

在 PowerShell 中运行：
```powershell
.\dev-with-proxy.ps1
```

### Option 3: Command Line

```bash
pnpm run dev:proxy
```

## ⚙️ 前置要求

### 1. 安装 Clash 代理

确保 Clash 或其他代理软件正在运行，并查看端口号。

### 2. 配置代理端口

打开 Clash → 设置 → 记录 HTTP 代理端口号

然后更新配置文件中的端口号：

**.env.local** (Line 5-6):
```bash
HTTP_PROXY=http://127.0.0.1:YOUR_PORT
HTTPS_PROXY=http://127.0.0.1:YOUR_PORT
```

**dev-with-proxy.bat** (Line 6):
```batch
set PROXY_PORT=YOUR_PORT
```

**scripts/dev-with-proxy.mjs** (Line 9):
```javascript
const PROXY_PORT = YOUR_PORT;
```

### 3. 确保 Clash 模式正确

- 推荐使用**全局模式** (Global)
- 或者**规则模式** (Rule) 但确保 localhost 不被拦截

## ✅ 验证步骤

### 1. 测试代理是否运行

启动服务器时，你应该看到：
```
🚀 Starting VideoFly with Google OAuth proxy support...
📡 Proxy: http://127.0.0.1:8890

✅ Proxy is reachable

✨ Starting Next.js dev server...
```

或者 Next.js 日志中：
```
[Next.js] Configuring proxy: http://127.0.0.1:8890
[Next.js] ✅ Proxy configured successfully
```

### 2. 测试 Google 登录

1. 访问 http://localhost:3000
2. 点击 "Sign in"
3. 选择 "Continue with Google"
4. 选择账号并授权
5. **成功！** 应该会跳转到 dashboard

## ❓ 故障排查

### 问题 1: "Proxy is NOT reachable"

**解决方法**:
1. 确保 Clash 正在运行
2. 检查端口号是否正确
3. 在 Clash 设置中确认 HTTP 代理端口

### 问题 2: Google 登录超时或失败

**解决方法**:
1. 切换 Clash 到**全局模式**
2. 检查 Clash 日志，查看是否有错误
3. 尝试在浏览器中访问 https://accounts.google.com

### 问题 3: "fetch failed" 错误

**解决方法**:
1. 确认使用 `dev-with-proxy.bat` 或 `pnpm run dev:proxy` 启动
2. 不要直接使用 `pnpm dev`
3. 检查 Next.js 启动日志中是否有 "Proxy configured" 消息

## 📝 环境变量说明

项目使用以下环境变量来配置代理：

- `HTTP_PROXY` - HTTP 代理地址
- `HTTPS_PROXY` - HTTPS 代理地址

这些变量在以下位置设置：
- `.env.local` - Next.js 自动加载
- 启动脚本 - 显式设置

## 🎯 成功标志

如果一切正常，你应该看到：

✅ 启动时：`[Next.js] ✅ Proxy configured successfully`
✅ 登录时：Google 登录页面可以打开
✅ 授权后：自动跳转到 dashboard（不是 error 页面）

## 💡 提示

- 每次启动服务器前，确保 Clash 正在运行
- 如果更换了代理端口，记得更新所有配置文件
- 推荐使用全局模式，规则模式可能会有问题

---

如有问题，请检查：
1. Clash 是否运行？
2. 端口号是否正确？
3. 使用了正确的启动命令吗？
