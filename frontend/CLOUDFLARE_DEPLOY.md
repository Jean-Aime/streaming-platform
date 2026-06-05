# Cloudflare Pages Deployment Guide

## Quick Deploy Steps

### 1. Build Locally (Test)
```bash
cd frontend
npm run build
```

### 2. Deploy to Cloudflare Pages

#### Option A: Using Wrangler CLI (Recommended)
```bash
# Install wrangler globally if not already installed
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Deploy to Cloudflare Pages
wrangler pages deploy .output/public --project-name=streaming-platform-reba
```

#### Option B: Using GitHub Integration
1. Push your code to GitHub
2. Go to [Cloudflare Dashboard](https://dash.cloudflare.com) → Pages
3. Click "Create a project" → "Connect to Git"
4. Select your repository
5. Configure build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `.output/public`
   - **Root directory:** `frontend`
   - **Node version:** 18 or higher

### 3. Environment Variables
In Cloudflare Pages dashboard, add:
```
VITE_API_URL=https://your-backend-api.railway.app
```

### 4. Build Settings in Cloudflare Dashboard
- Framework preset: **None**
- Build command: `npm run build`
- Build output directory: `.output/public`
- Root directory: `frontend`
- Node.js version: `18` or higher

## Troubleshooting

### Issue: 404 Error
**Solution:** Make sure:
1. Build output directory is `.output/public`
2. Compatibility flags include `nodejs_compat`
3. The build completed successfully

### Issue: Build Fails
**Solution:**
```bash
# Clear cache and rebuild
rm -rf node_modules .output
npm install
npm run build
```

### Issue: Environment Variables Not Working
**Solution:** 
- Add variables in Cloudflare Pages dashboard under Settings → Environment Variables
- Prefix all frontend variables with `VITE_`
- Redeploy after adding variables

## Current Configuration

✅ **wrangler.toml** - Configured for Cloudflare Pages
✅ **cloudflare-pages.json** - Build settings configured
✅ **_routes.json** - SSR routing configured

## Deploy Now!

```bash
cd frontend
npm run build
wrangler pages deploy .output/public --project-name=streaming-platform-reba
```

Your site will be live at: https://streaming-platform-reba.pages.dev
