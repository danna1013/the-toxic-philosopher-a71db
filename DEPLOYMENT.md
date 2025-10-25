# 部署文档 - 毒舌哲学家

本文档提供完整的部署和复现指南,确保您可以在任何环境中完美运行本项目。

## 📋 目录

- [环境要求](#环境要求)
- [本地开发](#本地开发)
- [环境变量配置](#环境变量配置)
- [生产部署](#生产部署)
- [GitHub部署](#github部署)
- [故障排查](#故障排查)

## 🔧 环境要求

### 必需软件
- **Node.js**: >= 18.0.0 (推荐使用 18.x 或 20.x LTS版本)
- **包管理器**: pnpm (推荐) / npm / yarn
- **Git**: >= 2.0.0

### 推荐配置
- **操作系统**: macOS / Linux / Windows 10+
- **内存**: >= 4GB RAM
- **磁盘空间**: >= 500MB

### 安装Node.js

#### macOS (使用Homebrew)
```bash
brew install node@20
```

#### Ubuntu/Debian
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### Windows
从 [Node.js官网](https://nodejs.org/) 下载安装包

### 安装pnpm (推荐)
```bash
npm install -g pnpm
```

## 🚀 本地开发

### 1. 克隆项目
```bash
# 从GitHub克隆
git clone https://github.com/YOUR_USERNAME/toxic-philosopher.git
cd toxic-philosopher
```

### 2. 安装依赖
```bash
# 使用pnpm (推荐)
pnpm install

# 或使用npm
npm install

# 或使用yarn
yarn install
```

### 3. 配置环境变量
创建 `.env` 文件:
```bash
cp .env.example .env
```

编辑 `.env` 文件,填入您的API配置:
```env
# OpenAI API配置
BUILT_IN_FORGE_API_URL=https://your-api-endpoint.com
BUILT_IN_FORGE_API_KEY=your_api_key_here

# JWT密钥 (可选,用于用户认证)
JWT_SECRET=your_jwt_secret_here

# 应用配置
VITE_APP_TITLE=毒舌哲学家
VITE_APP_LOGO=/logo.png
```

### 4. 启动开发服务器
```bash
pnpm run dev
```

访问 `http://localhost:3000` 查看效果

### 5. 构建生产版本
```bash
pnpm run build
```

构建产物输出到 `dist/` 目录

## 🔐 环境变量配置

### 必需变量

| 变量名 | 说明 | 示例 |
|--------|------|------|
| `BUILT_IN_FORGE_API_URL` | OpenAI API端点 | `https://api.openai.com/v1` |
| `BUILT_IN_FORGE_API_KEY` | OpenAI API密钥 | `sk-...` |

### 可选变量

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| `JWT_SECRET` | JWT签名密钥 | 随机生成 |
| `VITE_APP_TITLE` | 应用标题 | `毒舌哲学家` |
| `VITE_APP_LOGO` | Logo路径 | `/logo.png` |

### 获取OpenAI API密钥

1. 访问 [OpenAI Platform](https://platform.openai.com/)
2. 注册/登录账号
3. 进入 API Keys 页面
4. 创建新的API密钥
5. 复制密钥到 `.env` 文件

## 🌐 生产部署

### Vercel部署 (推荐)

#### 方式1: 通过GitHub自动部署
1. 将代码推送到GitHub
2. 访问 [Vercel](https://vercel.com/)
3. 点击 "Import Project"
4. 选择您的GitHub仓库
5. 配置环境变量
6. 点击 "Deploy"

#### 方式2: 使用Vercel CLI
```bash
# 安装Vercel CLI
npm install -g vercel

# 登录
vercel login

# 部署
vercel

# 部署到生产环境
vercel --prod
```

### Netlify部署

#### 通过GitHub自动部署
1. 访问 [Netlify](https://www.netlify.com/)
2. 点击 "New site from Git"
3. 选择GitHub仓库
4. 配置构建设置:
   - Build command: `pnpm run build`
   - Publish directory: `dist`
5. 添加环境变量
6. 点击 "Deploy site"

#### 使用Netlify CLI
```bash
# 安装Netlify CLI
npm install -g netlify-cli

# 登录
netlify login

# 部署
netlify deploy

# 部署到生产环境
netlify deploy --prod
```

### 自托管 (Nginx)

#### 1. 构建项目
```bash
pnpm run build
```

#### 2. 上传到服务器
```bash
# 使用scp
scp -r dist/* user@your-server:/var/www/toxic-philosopher/

# 或使用rsync
rsync -avz dist/ user@your-server:/var/www/toxic-philosopher/
```

#### 3. 配置Nginx
创建 `/etc/nginx/sites-available/toxic-philosopher`:
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/toxic-philosopher;
    index index.html;

    # 启用gzip压缩
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;

    # SPA路由支持
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 静态资源缓存
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|webp)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

#### 4. 启用站点
```bash
sudo ln -s /etc/nginx/sites-available/toxic-philosopher /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

#### 5. 配置HTTPS (可选但推荐)
```bash
# 使用Certbot
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

## 📦 GitHub部署

### 1. 创建GitHub仓库
```bash
# 初始化Git (如果还没有)
git init

# 添加远程仓库
git remote add origin https://github.com/YOUR_USERNAME/toxic-philosopher.git

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: 毒舌哲学家完整版本"

# 推送到GitHub
git push -u origin master
```

### 2. 仓库结构建议
确保包含以下文件:
- `README.md` - 项目说明
- `DEPLOYMENT.md` - 本部署文档
- `.gitignore` - 忽略文件配置
- `.env.example` - 环境变量示例
- `package.json` - 依赖配置
- `LICENSE` - 开源许可证

### 3. .gitignore配置
```gitignore
# 依赖
node_modules/
.pnpm-store/

# 构建产物
dist/
build/

# 环境变量
.env
.env.local
.env.production

# 日志
*.log
npm-debug.log*
pnpm-debug.log*

# 编辑器
.vscode/
.idea/
*.swp
*.swo

# 系统文件
.DS_Store
Thumbs.db

# 临时文件
*.tmp
.cache/
```

### 4. 创建.env.example
```env
# OpenAI API配置 (必需)
BUILT_IN_FORGE_API_URL=https://api.openai.com/v1
BUILT_IN_FORGE_API_KEY=your_api_key_here

# JWT密钥 (可选)
JWT_SECRET=your_jwt_secret_here

# 应用配置 (可选)
VITE_APP_TITLE=毒舌哲学家
VITE_APP_LOGO=/logo.png
```

## 🐛 故障排查

### 问题1: 依赖安装失败
```bash
# 清除缓存
pnpm store prune
rm -rf node_modules
rm pnpm-lock.yaml

# 重新安装
pnpm install
```

### 问题2: 构建失败
```bash
# 检查Node.js版本
node --version  # 应该 >= 18.0.0

# 检查TypeScript错误
pnpm run type-check

# 清除构建缓存
rm -rf dist
pnpm run build
```

### 问题3: API调用失败
检查环境变量:
```bash
# 确认.env文件存在
ls -la .env

# 检查环境变量是否正确加载
echo $BUILT_IN_FORGE_API_KEY
```

### 问题4: 图片加载失败
确保图片文件存在:
```bash
ls -lh client/public/*.webp
```

### 问题5: 端口被占用
```bash
# 查找占用端口的进程
lsof -i :3000

# 杀死进程
kill -9 <PID>

# 或使用不同端口
PORT=3001 pnpm run dev
```

## 📊 性能优化建议

### 1. 图片优化
- 使用WebP格式
- 启用懒加载
- 设置合适的图片尺寸

### 2. 代码分割
- 使用动态import
- 按路由分割代码
- 提取公共依赖

### 3. CDN加速
- 使用CDN托管静态资源
- 启用HTTP/2
- 配置合适的缓存策略

### 4. 压缩优化
- 启用Gzip/Brotli压缩
- 压缩JavaScript和CSS
- 优化SVG文件

## 🔒 安全建议

1. **保护API密钥**
   - 不要提交`.env`文件到Git
   - 使用环境变量管理敏感信息
   - 定期轮换API密钥

2. **HTTPS配置**
   - 生产环境必须使用HTTPS
   - 配置HSTS头
   - 使用Let's Encrypt免费证书

3. **依赖更新**
   - 定期更新依赖包
   - 使用`pnpm audit`检查漏洞
   - 及时修复安全问题

## 📞 支持与反馈

如果您在部署过程中遇到问题:

1. 查看本文档的故障排查部分
2. 查看项目的GitHub Issues
3. 提交新的Issue描述问题

---

**祝您部署顺利!** 🎉

