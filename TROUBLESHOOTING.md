# 🔧 Google OAuth 故障排查指南

## 问题诊断

从错误信息来看，主要问题是：**undici 包未正确安装**

## ✅ 解决步骤

### 步骤 1: 确保 Clash 正在运行

1. 打开 Clash
2. 确认 HTTP 代理端口是 **8890**
3. 切换到**全局模式**（推荐）

### 步骤 2: 手动安装 undici

在 PowerShell 中运行：

```powershell
# 删除旧的 undici（如果存在）
pnpm remove undici

# 安装 undici
pnpm add undici@6.20.1

# 或者使用 npm（如果 pnpm 有问题）
npm install undici@6.20.1 --save
```

### 步骤 3: 验证安装

```powershell
# 检查 undici 是否安装
ls node_modules\undici

# 应该看到 package.json 文件
```

### 步骤 4: 清理缓存并重启

```powershell
# 删除 .next 缓存
rm -r .next

# 重启开发服务器
pnpm dev
```

### 步骤 5: 查看启动日志

启动时应该看到：

```
[Auth] Setting up proxy for Google OAuth: http://127.0.0.1:8890
[Auth] ✅ Global proxy configured successfully
```

**如果没有看到这些日志，说明环境变量没有设置！**

### 步骤 6: 使用正确的启动命令

**不要直接使用 `pnpm dev`**

使用以下任一方式：

```powershell
# 方式 1: 设置环境变量后启动
$env:HTTP_PROXY="http://127.0.0.1:8890"
$env:HTTPS_PROXY="http://127.0.0.1:8890"
pnpm dev

# 方式 2: 双击运行
dev-with-proxy.bat

# 方式 3: 使用 npm script
pnpm run dev:proxy
```

## 🎯 验证代理是否工作

### 测试 1: 检查环境变量

启动后，在日志中搜索：
```
[Auth] Setting up proxy for Google OAuth: http://127.0.0.1:8890
```

如果看到 "No proxy configured"，说明 `.env.local` 没有被加载。

### 测试 2: 检查 undici 日志

应该看到：
```
[Auth] ✅ Global proxy configured successfully
```

如果看到 "Proxy setup failed: Cannot find module 'undici'"，说明 undici 没安装。

### 测试 3: 尝试 Google 登录

1. 访问 http://localhost:3000
2. 点击 "Sign in" → "Continue with Google"
3. 查看服务器日志

**成功标志**：
```
[Auth Proxy] Fetching via proxy: https://oauth2.googleapis.com/token
[Auth Proxy] Response status: 400  (或其他状态码)
```

**失败标志**：
```
fetch failed
TypeError: fetch failed
```

## 🚨 常见错误

### 错误 1: "Cannot find package 'undici'"

**原因**: undici 没有安装

**解决**:
```powershell
pnpm add undici@6.20.1 --force
```

### 错误 2: "No proxy configured"

**原因**: 环境变量未设置

**解决**:
```powershell
# 检查 .env.local 文件
cat .env.local | grep HTTP_PROXY

# 应该看到:
# HTTP_PROXY=http://127.0.0.1:8890
# HTTPS_PROXY=http://127.0.0.1:8890
```

### 错误 3: "connect ECONNREFUSED 127.0.0.1:8890"

**原因**: Clash 代理没有运行

**解决**:
1. 启动 Clash
2. 确认端口号是 8890
3. 重启开发服务器

### 错误 4: "fetch failed"

**原因**: 代理配置未生效

**解决**:
1. 确保 undici 已安装
2. 使用正确的启动命令（设置环境变量）
3. 查看日志确认代理已配置

## 📝 完整工作流程

```powershell
# 1. 确保 Clash 运行（端口 8890）

# 2. 安装依赖（首次）
pnpm install

# 3. 确认 undici 已安装
ls node_modules\undici\package.json

# 4. 设置环境变量并启动
$env:HTTP_PROXY="http://127.0.0.1:8890"
$env:HTTPS_PROXY="http://127.0.0.1:8890"
pnpm dev

# 5. 查看日志确认代理配置
# 应该看到: [Auth] ✅ Global proxy configured successfully

# 6. 测试 Google 登录
```

## 💡 终极方案（如果以上都不行）

如果所有方法都失败，可以：

1. **使用 Magic Link 邮箱登录**（不需要代理）
   - 配置 Resend API key
   - 使用邮箱登录代替 Google OAuth

2. **使用 VPN**
   - 启动 VPN
   - 不需要代理配置

3. **部署到 Vercel**
   - Vercel 在国外，不需要代理
   - Google OAuth 可以直接使用

---

如果按照以上步骤操作仍有问题，请提供：
1. 完整的启动日志
2. `ls node_modules\undici` 的输出
3. `cat .env.local | grep PROXY` 的输出
