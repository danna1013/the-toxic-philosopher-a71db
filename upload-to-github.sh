#!/bin/bash

# 毒舌哲学家 - GitHub上传脚本

echo "======================================"
echo "  毒舌哲学家 - GitHub上传工具"
echo "======================================"
echo ""

# 检查是否在项目目录
if [ ! -f "package.json" ]; then
    echo "❌ 错误: 请在项目根目录运行此脚本"
    exit 1
fi

# 检查Git是否已初始化
if [ ! -d ".git" ]; then
    echo "📦 初始化Git仓库..."
    git init
    echo "✅ Git仓库初始化完成"
else
    echo "✅ Git仓库已存在"
fi

# 获取GitHub仓库地址
echo ""
echo "请输入您的GitHub仓库地址 (例如: https://github.com/username/toxic-philosopher.git):"
read REPO_URL

if [ -z "$REPO_URL" ]; then
    echo "❌ 错误: 仓库地址不能为空"
    exit 1
fi

# 添加远程仓库
echo ""
echo "📡 添加远程仓库..."
git remote remove origin 2>/dev/null
git remote add origin "$REPO_URL"
echo "✅ 远程仓库添加完成"

# 添加所有文件
echo ""
echo "📝 添加文件到Git..."
git add .
echo "✅ 文件添加完成"

# 提交
echo ""
echo "💾 提交更改..."
git commit -m "Initial commit: 毒舌哲学家完整版本

- 首页: 极简黑白设计,粒子爆炸动画
- 选择页面: 宇宙星空主题,五个动画风格星球
- 流星效果: 3颗固定位置流星,渐变尾巴
- 对话界面: GPT-4o驱动,五位哲学家独特人格
- 性能优化: WebP图片,从9.3MB降到593KB
- 完整文档: README, DEPLOYMENT, PROJECT_INFO"
echo "✅ 提交完成"

# 推送到GitHub
echo ""
echo "🚀 推送到GitHub..."
git branch -M main
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "======================================"
    echo "  ✅ 上传成功!"
    echo "======================================"
    echo ""
    echo "您的项目已成功上传到GitHub:"
    echo "$REPO_URL"
    echo ""
    echo "下一步:"
    echo "1. 访问GitHub仓库查看代码"
    echo "2. 配置环境变量 (参考DEPLOYMENT.md)"
    echo "3. 部署到Vercel/Netlify (参考DEPLOYMENT.md)"
    echo ""
else
    echo ""
    echo "❌ 上传失败,请检查:"
    echo "1. GitHub仓库地址是否正确"
    echo "2. 是否有推送权限"
    echo "3. 网络连接是否正常"
    echo ""
fi
