# Next.js + Supabase + Vercel

这是一个已经初始化好的 Next.js 项目，默认接入 Supabase，适合直接部署到 Vercel。

## 1) 本地启动

```bash
npm install
cp .env.example .env.local
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。

## 2) 配置 Supabase

1. 在 Supabase 控制台创建项目。
2. 打开 `Project Settings -> API`，复制以下两个值：
   - `Project URL`
   - `anon public key`
3. 写入 `.env.local`：

```bash
NEXT_PUBLIC_SUPABASE_URL=你的 Project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=你的 anon public key
```

## 3) 同步到 Git

如果你要把 `haowo` 目录作为独立仓库：

```bash
git init
git add .
git commit -m "init: scaffold nextjs project with supabase"
git branch -M main
git remote add origin <你的仓库地址>
git push -u origin main
```

如果你要作为当前大仓库的一个子目录提交，请在仓库根目录执行 `git add haowo` 后再提交。

## 4) 发布到 Vercel

1. 在 Vercel 中导入该 Git 仓库。
2. 在项目 `Settings -> Environment Variables` 中添加：
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. 触发部署（首次导入会自动部署）。

完成后每次 push 到主分支都会自动触发 Vercel 部署。
