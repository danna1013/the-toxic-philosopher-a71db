# Vercel 部署指南

## 问题说明

当前项目包含Express服务器代码,但实际上这是一个**纯前端静态网站**,不需要服务器。

Express服务器只是用来托管静态文件的,在Vercel上是不必要的。Vercel可以直接托管静态文件并处理客户端路由。

## 解决方案

我已经为您配置好了Vercel部署所需的文件:

### 1. `vercel.json` 配置文件

```json
{
  "buildCommand": "pnpm run build",
  "outputDirectory": "dist/public",
  "devCommand": "pnpm run dev",
  "installCommand": "pnpm install",
  "framework": null,
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

**配置说明:**
- `buildCommand`: 使用 `pnpm run build` 只构建前端,不构建服务器
- `outputDirectory`: 指定构建输出目录为 `dist/public`
- `rewrites`: 处理客户端路由,所有路径都指向 `index.html`

### 2. 修改 `package.json`

```json
{
  "scripts": {
    "build": "vite build",
    "build:full": "vite build && esbuild server/index.ts ..."
  }
}
```

**修改说明:**
- `build`: 只构建前端(用于Vercel部署)
- `build:full`: 构建前端+服务器(用于自托管部署)

## Vercel 部署步骤

### 方式1: 通过Vercel网站部署(推荐)

1. **登录Vercel**
   - 访问 https://vercel.com
   - 使用GitHub账号登录

2. **导入项目**
   - 点击 "Add New..." → "Project"
   - 选择 `the-toxic-philosopher` 仓库
   - 点击 "Import"

3. **配置项目**
   - **Framework Preset**: 选择 "Other" 或 "Vite"
   - **Root Directory**: 保持默认 `./`
   - **Build Command**: `pnpm run build` (会自动读取vercel.json)
   - **Output Directory**: `dist/public` (会自动读取vercel.json)
   - **Install Command**: `pnpm install`

4. **配置环境变量**(如果需要)
   ```
   BUILT_IN_FORGE_API_URL=你的API地址
   BUILT_IN_FORGE_API_KEY=你的API密钥
   ```

5. **部署**
   - 点击 "Deploy"
   - 等待构建完成(约1-2分钟)
   - 部署成功后会得到一个 `.vercel.app` 域名

### 方式2: 通过Vercel CLI部署

1. **安装Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **登录Vercel**
   ```bash
   vercel login
   ```

3. **部署**
   ```bash
   cd /path/to/toxic-philosopher
   vercel
   ```

4. **生产部署**
   ```bash
   vercel --prod
   ```

## 验证部署

部署成功后,访问Vercel提供的URL,应该能看到:
- ✅ 首页正常显示
- ✅ 点击"点击进入"跳转到选择页面
- ✅ 选择页面显示5个星球
- ✅ 点击星球进入对话页面
- ✅ 所有动画效果正常

## 常见问题

### Q1: 部署后页面刷新404

**原因:** 客户端路由没有正确配置

**解决:** 确保 `vercel.json` 中有 `rewrites` 配置:
```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### Q2: 构建失败,提示找不到模块

**原因:** 依赖没有正确安装

**解决:** 
1. 删除 `node_modules` 和 `pnpm-lock.yaml`
2. 重新运行 `pnpm install`
3. 提交更新后的 `pnpm-lock.yaml`

### Q3: 图片加载失败

**原因:** 图片路径不正确

**解决:** 确保图片在 `client/public/` 目录下,并使用绝对路径:
```typescript
<img src="/web-socrates.webp" alt="Socrates" />
```

### Q4: API调用失败

**原因:** 环境变量没有配置

**解决:** 在Vercel项目设置中添加环境变量:
- Settings → Environment Variables
- 添加 `BUILT_IN_FORGE_API_URL` 和 `BUILT_IN_FORGE_API_KEY`

## 自定义域名

1. 在Vercel项目设置中点击 "Domains"
2. 输入您的域名(例如: `toxic-philosopher.com`)
3. 按照提示在域名DNS设置中添加记录:
   - Type: `A`
   - Name: `@`
   - Value: `76.76.21.21`
   
   或
   
   - Type: `CNAME`
   - Name: `www`
   - Value: `cname.vercel-dns.com`

4. 等待DNS生效(通常5-30分钟)

## 性能优化

Vercel会自动提供:
- ✅ 全球CDN加速
- ✅ 自动HTTPS证书
- ✅ 图片优化
- ✅ Gzip/Brotli压缩
- ✅ HTTP/2支持

## 监控和分析

在Vercel控制台可以查看:
- 部署历史
- 访问统计
- 性能指标
- 错误日志

## 其他部署平台

如果不想使用Vercel,也可以部署到:

### Netlify
1. 创建 `netlify.toml`:
   ```toml
   [build]
     command = "pnpm run build"
     publish = "dist/public"
   
   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

2. 连接GitHub仓库并部署

### Cloudflare Pages
1. 连接GitHub仓库
2. 配置构建:
   - Build command: `pnpm run build`
   - Build output directory: `dist/public`

### 自托管
如果需要自托管,使用 `build:full` 命令:
```bash
pnpm run build:full
pnpm start
```

这会构建完整的应用(包括Express服务器)。

## 总结

- ✅ 使用 `vercel.json` 配置部署
- ✅ `build` 命令只构建前端
- ✅ 配置 `rewrites` 处理客户端路由
- ✅ 添加必要的环境变量
- ✅ 部署后验证所有功能

现在您可以成功部署到Vercel了! 🚀

