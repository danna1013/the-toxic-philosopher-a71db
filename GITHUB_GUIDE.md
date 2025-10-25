# GitHub上传和复现指南

本指南将帮助您将"毒舌哲学家"项目上传到GitHub,并确保其他人可以完美复现。

## 📋 准备工作

### 1. 创建GitHub账号
如果您还没有GitHub账号:
1. 访问 [github.com](https://github.com)
2. 点击 "Sign up" 注册账号
3. 验证邮箱

### 2. 创建新仓库
1. 登录GitHub
2. 点击右上角 "+" → "New repository"
3. 填写仓库信息:
   - **Repository name**: `toxic-philosopher`
   - **Description**: `一个具有超现实主义极简风格的AI对话产品,让五位哲学大师用"毒舌"的方式给你智慧`
   - **Public/Private**: 选择Public(公开)或Private(私有)
   - **不要**勾选 "Initialize this repository with a README"
4. 点击 "Create repository"

### 3. 安装Git
如果您还没有安装Git:

**macOS**:
```bash
brew install git
```

**Ubuntu/Debian**:
```bash
sudo apt-get install git
```

**Windows**:
从 [git-scm.com](https://git-scm.com/) 下载安装包

### 4. 配置Git
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## 🚀 方式一: 使用自动化脚本 (推荐)

我们提供了一个自动化脚本,可以一键完成上传:

```bash
cd /path/to/toxic-philosopher
./upload-to-github.sh
```

按提示输入您的GitHub仓库地址,脚本会自动完成:
- Git初始化
- 添加远程仓库
- 提交所有文件
- 推送到GitHub

## 🔧 方式二: 手动上传

### 步骤1: 初始化Git仓库
```bash
cd /path/to/toxic-philosopher
git init
```

### 步骤2: 添加远程仓库
```bash
# 替换为您的GitHub仓库地址
git remote add origin https://github.com/YOUR_USERNAME/toxic-philosopher.git
```

### 步骤3: 添加文件
```bash
git add .
```

### 步骤4: 提交
```bash
git commit -m "Initial commit: 毒舌哲学家完整版本"
```

### 步骤5: 推送到GitHub
```bash
git branch -M main
git push -u origin main
```

## 📦 项目文件清单

确保以下文件都已包含:

### 核心代码
- [x] `client/` - 前端代码目录
- [x] `client/src/` - 源代码
- [x] `client/public/` - 静态资源(5张WebP星球图片)
- [x] `package.json` - 依赖配置
- [x] `vite.config.ts` - Vite配置
- [x] `tailwind.config.ts` - Tailwind配置
- [x] `tsconfig.json` - TypeScript配置

### 文档
- [x] `README.md` - 项目说明
- [x] `DEPLOYMENT.md` - 部署文档
- [x] `PROJECT_INFO.md` - 项目详细信息
- [x] `GITHUB_GUIDE.md` - 本文件

### 配置文件
- [x] `.gitignore` - Git忽略文件
- [x] `upload-to-github.sh` - 上传脚本

### 资源文件
- [x] `docs/preview.png` - 项目预览图

## 🔐 环境变量配置

**重要**: 环境变量已由Manus平台管理,不需要手动创建.env文件!

### 已配置的环境变量
项目已包含以下环境变量(由Manus平台自动注入):
- `BUILT_IN_FORGE_API_URL` - OpenAI API端点
- `BUILT_IN_FORGE_API_KEY` - OpenAI API密钥
- `JWT_SECRET` - JWT签名密钥
- `VITE_APP_TITLE` - 应用标题
- `VITE_APP_LOGO` - Logo路径

### 在其他环境复现时
如果您需要在本地或其他平台运行,需要自行配置这些环境变量。

**获取OpenAI API密钥**:
1. 访问 [OpenAI Platform](https://platform.openai.com/)
2. 注册/登录账号
3. 进入 API Keys 页面
4. 创建新的API密钥

**配置方式**:
- **本地开发**: 创建`.env`文件并添加上述变量
- **Vercel**: 在项目设置 → Environment Variables 中添加
- **Netlify**: 在Site settings → Build & deploy → Environment 中添加

## ✅ 验证上传

上传完成后,验证以下内容:

### 1. 检查GitHub仓库
访问 `https://github.com/YOUR_USERNAME/toxic-philosopher`

确认以下内容:
- [x] 所有文件都已上传
- [x] README.md 正确显示
- [x] 图片资源可以访问
- [x] 代码高亮正常

### 2. 克隆测试
在另一个目录测试克隆:
```bash
git clone https://github.com/YOUR_USERNAME/toxic-philosopher.git
cd toxic-philosopher
pnpm install
# 配置环境变量后
pnpm run dev
```

### 3. 检查文档
确认所有文档链接正常:
- README.md 中的图片链接
- 文档之间的相互引用
- 外部链接的有效性

## 🌐 部署到线上

### Vercel部署 (推荐)

#### 自动部署
1. 访问 [vercel.com](https://vercel.com)
2. 使用GitHub账号登录
3. 点击 "Import Project"
4. 选择 `toxic-philosopher` 仓库
5. 配置环境变量:
   - `BUILT_IN_FORGE_API_URL`
   - `BUILT_IN_FORGE_API_KEY`
6. 点击 "Deploy"

#### CLI部署
```bash
npm install -g vercel
vercel login
vercel
```

### Netlify部署

1. 访问 [netlify.com](https://www.netlify.com)
2. 使用GitHub账号登录
3. 点击 "New site from Git"
4. 选择 `toxic-philosopher` 仓库
5. 配置构建设置:
   - Build command: `pnpm run build`
   - Publish directory: `dist`
6. 添加环境变量
7. 点击 "Deploy site"

## 📝 完美复现清单

其他人克隆您的项目后,应该能够:

### 1. 快速启动
```bash
# 克隆项目
git clone https://github.com/YOUR_USERNAME/toxic-philosopher.git
cd toxic-philosopher

# 安装依赖
pnpm install

# 配置环境变量 (创建.env文件并添加API密钥)

# 启动开发服务器
pnpm run dev
```

### 2. 查看完整文档
- `README.md` - 了解项目概况
- `DEPLOYMENT.md` - 学习如何部署
- `PROJECT_INFO.md` - 深入了解技术细节
- `GITHUB_GUIDE.md` - 学习如何上传到GitHub

### 3. 构建和部署
```bash
# 构建生产版本
pnpm run build

# 预览生产版本
pnpm run preview
```

## 🐛 常见问题

### Q1: 推送失败,提示权限错误
**A**: 检查以下内容:
1. 是否正确配置了Git用户名和邮箱
2. 是否有仓库的写入权限
3. 如果使用HTTPS,是否需要Personal Access Token

生成Personal Access Token:
1. GitHub → Settings → Developer settings → Personal access tokens
2. 点击 "Generate new token"
3. 选择 `repo` 权限
4. 使用token作为密码推送

### Q2: 图片无法显示
**A**: 确认:
1. 图片文件已上传到 `client/public/` 目录
2. 图片路径正确(相对路径)
3. 图片格式为WebP

### Q3: 依赖安装失败
**A**: 尝试:
```bash
# 清除缓存
rm -rf node_modules
rm pnpm-lock.yaml

# 重新安装
pnpm install
```

### Q4: 构建失败
**A**: 检查:
1. Node.js版本 >= 18.0.0
2. TypeScript错误: `pnpm run type-check`
3. 环境变量是否正确配置

### Q5: API调用失败
**A**: 确认:
1. 环境变量已正确配置
2. OpenAI API密钥有效
3. API配额未超限

## 📞 获取帮助

如果遇到问题:

1. **查看文档**
   - README.md
   - DEPLOYMENT.md
   - PROJECT_INFO.md

2. **检查Issues**
   - 查看GitHub仓库的Issues
   - 搜索类似问题

3. **提交Issue**
   - 描述问题
   - 提供错误信息
   - 说明环境信息

## 🎉 成功标志

当您完成以下步骤,说明上传成功:

- [x] GitHub仓库创建成功
- [x] 所有代码和文档已上传
- [x] 可以通过 `git clone` 克隆项目
- [x] 其他人可以运行 `pnpm install` 和 `pnpm run dev`
- [x] 部署到Vercel/Netlify成功
- [x] 线上版本可以正常访问

---

**祝您上传顺利!** 🚀

如有任何问题,欢迎在GitHub Issues中提问。

