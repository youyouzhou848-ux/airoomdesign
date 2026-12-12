# Vercel 自动部署问题诊断与修复

## 📋 问题现象
- 代码推送到 GitHub 后，Vercel 没有自动触发部署
- 最新提交 `16efad9 feat: add hero background video` 没有出现在 Vercel 部署历史中
- 最新部署还是 2月1日的旧代码

## 🔍 诊断步骤

### 1. 检查 Git 凭证配置

```bash
# 查看当前 Git 配置
git config user.name
git config user.email

# 查看远程仓库
git remote -v

# 查看分支跟踪
git branch -vv
```

### 2. 检查 GitHub Webhook

访问：https://github.com/youyouzhou848-ux/nanovideo/settings/hooks

查看是否有 Vercel webhook，以及最近的交付状态。

### 3. 检查 Vercel Git 设置

在 Vercel Dashboard：
- 项目 → Settings → Git
- 确认 "Watching" 是否勾选
- 确认监听的分支是 "main"
- 确认 "Auto Deploy" 是否启用

## 🛠️ 修复方案

### 方案 A：清除并重新配置 Git 凭证（推荐）

#### Windows 步骤：

1. **打开 Windows 凭证管理器**
   - Win + R → 输入 `control` → 用户账户 → 凭据管理器
   - 或：控制面板 → 用户账户 → 凭据管理器

2. **删除旧的 GitHub 凭证**
   - 在 "Windows 凭据" 下
   - 查找以 `git:https://github.com` 开头的条目
   - 删除所有相关凭据

3. **重新配置 Git 用户信息**
   ```bash
   # 确保使用与 GitHub 仓库一致的账户
   git config --global user.name "youyouzhou848-ux"
   git config --global user.email "你的GitHub账户邮箱"
   ```

4. **测试推送**
   ```bash
   # 创建一个测试提交
   git commit --allow-empty -m "test: trigger vercel deployment"
   git push origin main
   ```

### 方案 B：重新连接 Vercel Git 集成

1. **在 Vercel Dashboard 中**：
   - 进入项目 → Settings → Git
   - 点击 "Disconnect" 断开连接
   - 等待 10 秒
   - 点击 "Connect to Git" 重新连接
   - 选择 `youyouzhou848-ux/nanovideo` 仓库
   - 确认连接后，Vercel 会重新创建 webhook

2. **验证 webhook**：
   - 访问 https://github.com/youyouzhou848-ux/nanovideo/settings/hooks
   - 应该能看到新的 Vercel webhook
   - 点击 webhook 查看最近的交付状态

### 方案 C：检查并修复 GitHub Webhook 手动

如果 webhook 存在但不工作：

1. **编辑 Webhook**：
   - 在 GitHub 仓库设置 → Webhooks
   - 找到 Vercel webhook
   - 查看最近的 "Recent Deliveries"
   - 如果有红色失败标记，点击查看错误信息

2. **常见错误**：
   - **401 Unauthorized**: 凭证过期，需要重新连接
   - **Timeout**: 网络问题，重试即可
   - **Branch not watched**: Vercel 没有监听此分支

### 方案 D：使用 SSH 替代 HTTPS（可选）

```bash
# 将远程 URL 从 HTTPS 改为 SSH
git remote set-url origin git@github.com:youyouzhou848-ux/nanovideo.git

# 配置 SSH 密钥（如果没有）
ssh-keygen -t ed25519 -C "youyouzhou848@gmail.com"

# 将公钥添加到 GitHub
cat ~/.ssh/id_ed25519.pub
# 复制内容到：GitHub → Settings → SSH and GPG keys → New SSH key
```

## ✅ 验证自动部署

修复后，验证自动部署是否工作：

1. **创建测试提交**：
   ```bash
   echo "test" > test-deploy.txt
   git add test-deploy.txt
   git commit -m "test: verify auto deployment"
   git push origin main
   ```

2. **检查 Vercel**：
   - 访问 Vercel Dashboard → Deployments
   - 应该在 30 秒内看到新的部署开始
   - 状态应为 "Building" → "Ready"

3. **检查 GitHub Webhook**：
   - 访问 https://github.com/youyouzhou848-ux/nanovideo/settings/hooks
   - 点击 Vercel webhook → "Recent Deliveries"
   - 应该看到最新的推送触发了 webhook，状态为 200 OK

## 📝 常见问题 FAQ

### Q1: 为什么之前能用，现在不能了？
A: 可能的原因：
- Git 凭证过期
- GitHub token 权限变更
- Windows 更新重置了凭据管理器
- Vercel webhook 被意外删除或禁用

### Q2: 推送成功但 Vercel 没反应？
A: 检查：
1. GitHub webhook 是否有 200 响应
2. Vercel 是否监听正确的分支
3. Vercel 项目是否被暂停

### Q3: 如何确认 webhook 正常工作？
A: 在 GitHub webhook 设置中，查看 "Recent Deliveries"：
- 最新推送应该在列表中
- 响应状态应该是 200（绿色）
- 响应时间应该 < 5 秒

## 🎯 推荐的最佳实践

1. **使用与仓库一致的 Git 账户**
   - 确保 `git config user.email` 与 GitHub 账户邮箱一致

2. **定期检查 Webhook 状态**
   - 每月检查一次 GitHub webhook 交付状态

3. **使用 SSH 密钥而非 HTTPS**（可选）
   - 更安全，更稳定

4. **在 Vercel 中启用部署通知**
   - Settings → Notifications → Deploy notifications
   - 可以通过 Slack/Discord/Email 接收部署通知

## 📞 如果问题仍然存在

如果以上方案都无法解决，可能需要：

1. **联系 Vercel 支持**
   - Vercel Dashboard → Help → Support

2. **检查 GitHub 仓库设置**
   - Settings → Webhooks
   - Settings → Branches（分支保护规则）

3. **查看 Vercel 部署日志**
   - 部署详情页 → "Build Log" 或 "Function Log"

---

**最后更新**: 2026-02-05
**问题**: Vercel 自动部署未触发
**状态**: 待修复
