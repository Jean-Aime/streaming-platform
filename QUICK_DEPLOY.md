# ⚡ QUICK DEPLOY TO CLOUDFLARE

## 🚀 Option 1: GitHub Integration (Recommended)

### Step 1: Push to GitHub

```bash
# Make sure you're in the project root
cd e:\xampp\htdocs\streaming-platform-new

# Add all files
git add .

# Commit changes
git commit -m "Ready for Cloudflare deployment"

# Push to GitHub (update with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/streaming-platform.git
git branch -M main
git push -u origin main
```

### Step 2: Connect Cloudflare Pages

1. Go to: https://dash.cloudflare.com/65c12b8d31fe8a33511cca0c62f532d1/pages
2. Click **"Create a project"** → **"Connect to Git"**
3. Select your repository
4. Configure:

```
Project name:           streaming-platform-reba
Production branch:      main
Build command:          cd frontend && npm install && npm run build
Build output directory: frontend/dist/client
```

5. Add environment variable:

```
NODE_VERSION = 20.11.0
```

6. Click **"Save and Deploy"**

---

## 🚀 Option 2: Direct Deploy with Wrangler

### Step 1: Install Wrangler

```bash
npm install -g wrangler
```

### Step 2: Login

```bash
wrangler login
```

### Step 3: Build & Deploy

```bash
# Build frontend
cd frontend
npm install
npm run build

# Deploy to Cloudflare Pages
wrangler pages deploy dist/client --project-name=streaming-platform-reba
```

---

## 🎯 What's Deployed?

✅ **Frontend on Cloudflare Pages**
- React 19 app with TanStack Start
- All static assets
- 4 language support (EN, RW, FR, SW)
- Responsive design
- Dark theme

---

## 🔗 Your URLs

After deployment:

```
Frontend:  https://streaming-platform-reba.pages.dev
Dashboard: https://dash.cloudflare.com/65c12b8d31fe8a33511cca0c62f532d1/pages
```

---

## 🐛 Troubleshooting

### Build Failed?

Check build logs in Cloudflare dashboard. Common fixes:

1. **Node version**: Set `NODE_VERSION=20.11.0` in environment variables
2. **Build command**: Make sure it's `cd frontend && npm install && npm run build`
3. **Output directory**: Should be `frontend/dist/client`

### Routes Not Working?

The `_redirects` file is already configured for SPA routing.

### API Not Connecting?

Update `frontend/.env.production` with your backend URL after deploying the backend.

---

## 📝 Next Steps

1. ✅ Deploy frontend (you're doing this now)
2. ⏳ Deploy backend to Railway/Render (see CLOUDFLARE_DEPLOYMENT_COMPLETE.md)
3. ⏳ Connect frontend to backend API
4. ⏳ Test the full application
5. ⏳ Add custom domain (optional)

---

## 💡 Pro Tips

- **Auto Deploy**: GitHub integration auto-deploys on every push
- **Preview URLs**: Every PR gets a unique preview URL
- **Environment Variables**: Set different values for production/preview
- **Custom Domain**: Add your domain in Pages settings

---

**Need help?** Open `CLOUDFLARE_DEPLOYMENT_COMPLETE.md` for the full guide.
