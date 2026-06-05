# 🚀 Cloudflare Deployment Guide - Streaming Platform

## 📊 Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    USER REQUEST                         │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│           Cloudflare Pages (Frontend)                   │
│  • React 19 + TanStack Start                           │
│  • Static assets + SSR                                 │
│  • Global CDN                                          │
│  • Domain: streaming-platform-reba.pages.dev           │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ API Calls
                     ▼
┌─────────────────────────────────────────────────────────┐
│           Backend API (Choose One)                      │
│                                                         │
│  Option A: Railway/Render (Recommended)                │
│  • NestJS + PostgreSQL                                 │
│  • Full Prisma support                                 │
│  • Persistent database                                 │
│                                                         │
│  Option B: Cloudflare Workers + D1                     │
│  • Requires Prisma migration                           │
│  • Serverless database                                 │
└─────────────────────────────────────────────────────────┘
```

---

## 🎯 STEP 1: Deploy Frontend to Cloudflare Pages

### Method 1: GitHub Integration (Recommended)

#### A. Push to GitHub

```bash
# Navigate to project root
cd e:\xampp\htdocs\streaming-platform-new

# Initialize git if not already done
git init
git add .
git commit -m "Prepare for Cloudflare Pages deployment"

# Add remote and push
git remote add origin https://github.com/YOUR_USERNAME/streaming-platform.git
git branch -M main
git push -u origin main
```

#### B. Connect to Cloudflare Pages

1. **Go to Cloudflare Dashboard**
   - URL: https://dash.cloudflare.com/65c12b8d31fe8a33511cca0c62f532d1/pages

2. **Create New Project**
   - Click **"Create a project"**
   - Select **"Connect to Git"**

3. **Configure Repository**
   - Authorize GitHub
   - Select your `streaming-platform` repository
   - Click **"Begin setup"**

4. **Build Settings**
   ```
   Project name:           streaming-platform-reba
   Production branch:      main
   Framework preset:       None (Custom)
   Build command:          cd frontend && npm install && npm run build
   Build output directory: frontend/dist/client
   Root directory:         (leave empty)
   ```

5. **Environment Variables**
   ```
   NODE_VERSION=20.11.0
   VITE_API_URL=https://your-backend-api.railway.app
   ```

6. **Click "Save and Deploy"**

---

### Method 2: Direct Upload via Wrangler CLI

#### A. Install Wrangler

```bash
npm install -g wrangler
```

#### B. Login to Cloudflare

```bash
wrangler login
```

#### C. Build Frontend

```bash
cd frontend
npm install
npm run build
```

#### D. Deploy to Pages

```bash
wrangler pages deploy dist/client --project-name=streaming-platform-reba
```

---

## 🎯 STEP 2: Deploy Backend (Choose Your Option)

### Option A: Railway (Recommended for PostgreSQL)

#### 1. Install Railway CLI

```bash
npm install -g @railway/cli
```

#### 2. Login to Railway

```bash
railway login
```

#### 3. Initialize Project

```bash
cd backend
railway init
```

#### 4. Add PostgreSQL Database

```bash
railway add --database postgresql
```

#### 5. Deploy Backend

```bash
railway up
```

#### 6. Set Environment Variables

```bash
railway variables set JWT_SECRET="your-production-secret"
railway variables set FRONTEND_URL="https://streaming-platform-reba.pages.dev"
```

#### 7. Get Database URL

```bash
railway variables get DATABASE_URL
```

#### 8. Run Migrations

```bash
railway run npx prisma migrate deploy
railway run npx prisma db seed
```

---

### Option B: Render.com (Free Alternative)

#### 1. Create New Web Service

- Go to https://render.com
- Click **"New +"** → **"Web Service"**
- Connect GitHub repository

#### 2. Configure Service

```
Name:           streaming-platform-api
Environment:    Node
Region:         Auto (closest to users)
Branch:         main
Root Directory: backend
Build Command:  npm install && npx prisma generate && npm run build
Start Command:  npm run start:prod
```

#### 3. Add PostgreSQL Database

- Click **"New +"** → **"PostgreSQL"**
- Name: `streaming-platform-db`
- Copy Internal Database URL

#### 4. Environment Variables

```
DATABASE_URL=<internal-database-url>
JWT_SECRET=your-production-secret
FRONTEND_URL=https://streaming-platform-reba.pages.dev
NODE_ENV=production
```

#### 5. Deploy

- Click **"Create Web Service"**
- Wait for deployment
- Run migrations in Shell tab:
  ```bash
  npx prisma migrate deploy
  npx prisma db seed
  ```

---

### Option C: Fly.io (Low Latency)

#### 1. Install Fly CLI

```bash
# Windows (PowerShell)
iwr https://fly.io/install.ps1 -useb | iex
```

#### 2. Login and Launch

```bash
cd backend
fly auth login
fly launch
```

#### 3. Configure Database

```bash
fly postgres create
fly postgres attach <postgres-app-name>
```

#### 4. Deploy

```bash
fly deploy
```

---

## 🎯 STEP 3: Connect Frontend to Backend

### Update Frontend Environment

1. **Edit `frontend/.env.production`**

```bash
VITE_API_URL=https://your-backend-api.railway.app
```

2. **Update Cloudflare Pages Environment Variables**

- Go to Pages project → Settings → Environment variables
- Add: `VITE_API_URL` = `https://your-backend-api.railway.app`

3. **Redeploy Frontend**

```bash
# If using GitHub integration, just push:
git add .
git commit -m "Update API URL"
git push origin main

# If using Wrangler:
cd frontend
npm run build
wrangler pages deploy dist/client --project-name=streaming-platform-reba
```

---

## 🎯 STEP 4: Configure CORS

### Update Backend CORS Settings

Edit `backend/src/main.ts`:

```typescript
app.enableCors({
  origin: [
    'https://streaming-platform-reba.pages.dev',
    'http://localhost:8080', // Keep for development
  ],
  credentials: true,
});
```

Redeploy backend after this change.

---

## 🔧 Quick Deploy Commands

### Deploy Everything (After Initial Setup)

```bash
# Backend (Railway)
cd backend
git add .
git commit -m "Update backend"
git push railway main

# Frontend (Cloudflare Pages)
cd ../frontend
git add .
git commit -m "Update frontend"
git push origin main
```

---

## 🌐 Your Deployed URLs

After deployment, you'll have:

```
Frontend: https://streaming-platform-reba.pages.dev
Backend:  https://streaming-platform-api.railway.app (or your chosen platform)
Swagger:  https://streaming-platform-api.railway.app/api/docs
```

---

## 🐛 Troubleshooting

### Frontend Issues

**Build fails**: Check Node version
```bash
# Add .node-version file in frontend/
echo "20.11.0" > .node-version
```

**Routes not working**: Already configured in `public/_redirects`

**Slow loading**: Enable caching in Cloudflare Pages settings

### Backend Issues

**Database connection fails**: Check DATABASE_URL environment variable

**CORS errors**: Verify CORS settings in `main.ts`

**Migrations fail**: Run manually:
```bash
railway run npx prisma migrate deploy
```

---

## 🎉 Post-Deployment Checklist

- [ ] Frontend deployed to Cloudflare Pages
- [ ] Backend deployed to Railway/Render/Fly.io
- [ ] Database created and migrated
- [ ] Environment variables set
- [ ] CORS configured
- [ ] Test login works
- [ ] Test video streaming
- [ ] Test language switching
- [ ] Custom domain configured (optional)

---

## 💰 Cost Estimate

### Free Tier Limits

**Cloudflare Pages**
- ✅ Unlimited bandwidth
- ✅ 500 builds/month
- ✅ 1 build at a time

**Railway**
- ✅ $5 free credit/month
- ✅ ~470 hours runtime

**Render**
- ✅ 750 hours/month free
- ✅ 100GB bandwidth

**Fly.io**
- ✅ 3 shared CPUs
- ✅ 3GB RAM
- ✅ 160GB bandwidth

---

## 🚀 Next Steps

1. **Start with Method 1** (GitHub + Cloudflare Pages)
2. **Choose Railway** for backend (easiest PostgreSQL setup)
3. **Connect them** via environment variables
4. **Test thoroughly** before announcing
5. **Add custom domain** if desired

---

## 📞 Need Help?

If you encounter issues:

1. Check Cloudflare Pages build logs
2. Check Railway/Render deployment logs
3. Verify environment variables
4. Test API endpoints directly with Postman
5. Check browser console for frontend errors

---

**Ready to deploy? Start with pushing to GitHub!** 🚀
