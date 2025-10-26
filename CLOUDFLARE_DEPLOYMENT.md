# Cloudflare Pages 部署指南

本指南将帮助你将"毒舌哲学家"项目部署到 Cloudflare Pages，确保国内用户可以正常访问，微信也不会拦截。

## 📋 前置要求

- GitHub 账号（已有：danna1013/the-toxic-philosopher）
- Cloudflare 账号（免费注册：https://dash.cloudflare.com/sign-up）

## 🚀 部署步骤

### 第一步：注册/登录 Cloudflare

1. 访问 https://dash.cloudflare.com/sign-up
2. 使用邮箱注册（或直接用 GitHub 登录）
3. 验证邮箱后登录到控制台

### 第二步：创建 Cloudflare Pages 项目

1. 登录后，点击左侧菜单的 **"Workers & Pages"**
2. 点击右上角的 **"Create application"** 按钮
3. 选择 **"Pages"** 标签
4. 点击 **"Connect to Git"**

### 第三步：连接 GitHub 仓库

1. 选择 **"GitHub"** 作为 Git 提供商
2. 授权 Cloudflare 访问你的 GitHub 账号
3. 在仓库列表中找到并选择 **"the-toxic-philosopher"**
4. 点击 **"Begin setup"**

### 第四步：配置构建设置

在构建配置页面，填写以下信息：

| 配置项 | 值 |
|--------|-----|
| **Project name** | `toxic-philosopher`（或你喜欢的名字） |
| **Production branch** | `master` |
| **Framework preset** | `Vite` |
| **Build command** | `pnpm install && pnpm build` |
| **Build output directory** | `dist/public` |

**环境变量（可选）：**
暂时不需要设置，点击 **"Save and Deploy"**

### 第五步：等待部署完成

1. Cloudflare 会自动开始构建和部署
2. 首次部署大约需要 2-3 分钟
3. 部署成功后会显示绿色的 ✅ 标志
4. 你会看到一个类似 `toxic-philosopher.pages.dev` 的域名

### 第六步：测试访问

1. 点击生成的域名（例如：`https://toxic-philosopher.pages.dev`）
2. 检查页面是否正常显示
3. 测试所有功能是否正常工作
4. 用手机微信扫码测试是否可以打开

## 🎯 后续配置（可选）

### 自动部署

✅ 已自动配置！每次你推送代码到 GitHub 的 `master` 分支，Cloudflare 都会自动重新部署。

### 自定义域名（如果你有域名）

1. 在 Cloudflare Pages 项目页面，点击 **"Custom domains"**
2. 点击 **"Set up a custom domain"**
3. 输入你的域名（例如：`toxic-philosopher.com`）
4. 按照提示添加 DNS 记录
5. 等待 DNS 生效（通常 5-10 分钟）

### 性能优化

Cloudflare Pages 默认已启用：
- ✅ 全球 CDN 加速
- ✅ 自动 HTTPS
- ✅ HTTP/2 和 HTTP/3
- ✅ Brotli 压缩
- ✅ 自动缓存优化

## 🔍 常见问题

### Q: 部署失败怎么办？

**A:** 检查构建日志：
1. 在 Cloudflare Pages 项目页面，点击失败的部署
2. 查看 **"Build log"** 找到错误信息
3. 常见问题：
   - 构建命令错误：确保是 `pnpm install && pnpm build`
   - 输出目录错误：确保是 `dist/public`
   - 依赖安装失败：检查 `package.json` 和 `pnpm-lock.yaml`

### Q: 国内访问速度慢怎么办？

**A:** Cloudflare 在国内有 CDN 节点，通常速度很快。如果遇到慢的情况：
1. 等待 DNS 完全生效（最多 24 小时）
2. 清除浏览器缓存重试
3. 考虑绑定自定义域名

### Q: 微信会拦截吗？

**A:** 不会！Cloudflare Pages 的域名（`.pages.dev`）不在微信黑名单中，可以正常分享和访问。

### Q: 如何回滚到之前的版本？

**A:** 
1. 在 Cloudflare Pages 项目页面，点击 **"Deployments"**
2. 找到想要回滚的版本
3. 点击右侧的 **"..."** 菜单
4. 选择 **"Rollback to this deployment"**

## 📊 部署后的域名

部署成功后，你的网站将可以通过以下域名访问：

- **Cloudflare Pages 域名**: `https://toxic-philosopher.pages.dev`（或你设置的项目名）
- **自定义域名**（如果配置）: `https://你的域名.com`

## 🎉 完成！

恭喜！你的"毒舌哲学家"项目现在已经部署到 Cloudflare Pages，全球用户都可以访问了！

**下一步：**
- 分享链接给朋友测试
- 在微信中测试访问
- 监控访问数据（Cloudflare 提供免费的分析工具）

## 📞 需要帮助？

如果遇到任何问题，可以：
1. 查看 Cloudflare Pages 官方文档：https://developers.cloudflare.com/pages/
2. 查看构建日志找到具体错误
3. 检查 GitHub 仓库的代码是否正确推送

---

**Made with ❤️ by CSIG 云产品一部 Elisedai**

