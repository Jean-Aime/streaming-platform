# 🔗 CONNECT CLOUDFLARE PAGES TO GITHUB (AUTO-DEPLOY)

## ✅ Step 1: Code Pushed to GitHub ✅

Your code is now live at: https://github.com/Jean-Aime/streaming-platform

---

## 🎯 Step 2: Connect to Cloudflare Pages

### Follow These Steps Carefully:

### 1️⃣ **Open Cloudflare Dashboard**

Go to: https://dash.cloudflare.com/65c12b8d31fe8a33511cca0c62f532d1/pages

Or click here directly:
https://dash.cloudflare.com/65c12b8d31fe8a33511cca0c62f532d1/pages/view/streaming-platform-reba

---

### 2️⃣ **Configure Git Integration**

You have 2 options:

#### **Option A: Update Existing Project (Recommended)**

1. Click on your project: **"streaming-platform-reba"**
2. Click **"Settings"** tab
3. Click **"Builds & deployments"** on the left
4. Scroll to **"Source"** section
5. Click **"Connect to Git"** button

#### **Option B: Create New Project with Git**

1. Click **"Create a project"** button
2. Select **"Connect to Git"**
3. Choose **"GitHub"**

---

### 3️⃣ **Authorize GitHub**

1. Click **"Connect GitHub"** or **"Authorize Cloudflare Pages"**
2. GitHub will open in a new window
3. Click **"Authorize cloudflare"**
4. You might need to enter your GitHub password
5. Click **"Install & Authorize"**

---

### 4️⃣ **Select Your Repository**

1. You'll see a list of your GitHub repositories
2. Find and click: **"Jean-Aime/streaming-platform"**
3. Click **"Begin setup"**

---

### 5️⃣ **Configure Build Settings**

Copy these settings **EXACTLY**:

```
┌─────────────────────────────────────────────────────┐
│ Project name:                                       │
│ streaming-platform-reba                             │
├─────────────────────────────────────────────────────┤
│ Production branch:                                  │
│ main                                                │
├─────────────────────────────────────────────────────┤
│ Framework preset:                                   │
│ None (Select from dropdown)                         │
├─────────────────────────────────────────────────────┤
│ Build command:                                      │
│ cd frontend && npm install && npm run build         │
├─────────────────────────────────────────────────────┤
│ Build output directory:                             │
│ frontend/dist                                       │
├─────────────────────────────────────────────────────┤
│ Root directory (optional):                          │
│ (leave empty)                                       │
└─────────────────────────────────────────────────────┘
```

**IMPORTANT:**
- Build command: `cd frontend && npm install && npm run build`
- Build output: `frontend/dist` (not `frontend/dist/client`)

---

### 6️⃣ **Add Environment Variables**

Click **"Add variable"** and add:

```
Name:  NODE_VERSION
Value: 20.11.0
```

Click **"Add variable"** again (optional for production API):

```
Name:  VITE_API_URL
Value: https://your-backend-api.railway.app
```

---

### 7️⃣ **Save and Deploy**

1. Review all settings one more time
2. Click **"Save and Deploy"** button
3. Wait 2-3 minutes for the build to complete

---

## 🎉 What Happens Next?

### First Deployment:
```
┌──────────────────────────────────────────┐
│ [1/4] 📦 Installing dependencies...      │
│       ⏱️  ~60 seconds                     │
├──────────────────────────────────────────┤
│ [2/4] 🔨 Building frontend...            │
│       ⏱️  ~30 seconds                     │
├──────────────────────────────────────────┤
│ [3/4] 📤 Uploading to CDN...             │
│       ⏱️  ~20 seconds                     │
├──────────────────────────────────────────┤
│ [4/4] 🌐 Deploying globally...           │
│       ⏱️  ~10 seconds                     │
└──────────────────────────────────────────┘

Total Time: ~2-3 minutes
```

### After First Deployment:
- Every `git push` triggers automatic deployment
- Dependencies are cached (faster builds ~1-2 min)
- You'll get email notifications on success/failure
- Preview URLs for every commit

---

## 📊 View Deployment Progress

1. Stay on the Cloudflare Pages dashboard
2. You'll see **"Build in progress"** message
3. Click on the deployment to see live logs
4. Watch the build progress in real-time

**Build Logs Show:**
- npm install output
- Build process
- File uploads
- Deployment URL

---

## ✅ Deployment Success Indicators

When deployment is complete, you'll see:

```
✅ Build successful
✅ Deployment complete
✅ Live at: https://streaming-platform-reba.pages.dev
```

### Verify Your Deployment:

1. **Visit Production URL:**
   https://streaming-platform-reba.pages.dev

2. **Test These Features:**
   - [ ] Homepage loads
   - [ ] Movies display
   - [ ] Language switcher works
   - [ ] Mobile responsive
   - [ ] Fast loading

---

## 🔄 Auto-Deploy Workflow (Future Updates)

From now on, deploying is AUTOMATIC:

```
Step 1: Make changes to your code
        ↓
Step 2: Commit and push
        git add .
        git commit -m "Update movies"
        git push origin main
        ↓
Step 3: Cloudflare auto-builds and deploys
        (You get email notification)
        ↓
Step 4: Changes live in 2-3 minutes!
        ✅ Done!
```

**No manual deployment needed anymore!**

---

## 🎯 Important URLs to Bookmark

### Your Sites:
- **Production:** https://streaming-platform-reba.pages.dev
- **GitHub Repo:** https://github.com/Jean-Aime/streaming-platform
- **Dashboard:** https://dash.cloudflare.com/65c12b8d31fe8a33511cca0c62f532d1/pages/view/streaming-platform-reba

### Useful Pages:
- **Deployments:** See all deployments and their status
- **Analytics:** Visitor stats and performance
- **Settings:** Environment variables, custom domains
- **Builds:** Build history and logs

---

## 🐛 Troubleshooting

### Build Fails?

**Check build logs** in Cloudflare dashboard:
1. Go to "Deployments" tab
2. Click on the failed deployment
3. Review the error message

**Common Issues:**

#### ❌ "Command not found: npm"
**Fix:** Node version is wrong
**Solution:** Set `NODE_VERSION=20.11.0` in environment variables

#### ❌ "Cannot find module"
**Fix:** Dependencies not installed
**Solution:** Ensure build command is: `cd frontend && npm install && npm run build`

#### ❌ "Build directory not found"
**Fix:** Wrong output directory
**Solution:** Set output to `frontend/dist` (not `frontend/dist/client`)

#### ❌ "npm install fails"
**Fix:** Dependency conflicts
**Solution:** Add `--legacy-peer-deps` to build command:
```
cd frontend && npm install --legacy-peer-deps && npm run build
```

---

## 💡 Pro Tips

### Faster Builds:
- Dependencies are cached after first build
- Builds typically take 1-2 minutes after first deployment

### Preview Deployments:
- Every pull request gets a unique preview URL
- Test changes before merging to main

### Instant Rollback:
- Go to "Deployments" tab
- Click "⋯" on any previous deployment
- Click "Rollback to this deployment"

### Custom Domain:
1. Go to Settings → Custom domains
2. Click "Set up a custom domain"
3. Enter your domain (e.g., movies.yourdomain.com)
4. Follow DNS instructions

### Environment Variables:
- Set different values for production vs preview
- Access in code via `import.meta.env.VITE_*`

---

## 📧 Notifications

You'll receive emails for:
- ✅ Successful deployments
- ❌ Failed builds
- 🔔 Build started notifications

**Configure in:** Settings → Notifications

---

## 🎉 After Connection

Once connected, you have:

✅ **Automatic Deployments**
- Push to GitHub = Auto deploy

✅ **Preview URLs**
- Every PR gets unique URL

✅ **Rollback Support**
- One-click rollback to any version

✅ **Build History**
- See all deployments and logs

✅ **Analytics**
- Track visitors and performance

---

## 🚀 READY TO CONNECT?

### Quick Checklist:
- [x] Code pushed to GitHub ✅
- [ ] Open Cloudflare Dashboard
- [ ] Click "Connect to Git"
- [ ] Authorize GitHub
- [ ] Select repository
- [ ] Configure build settings
- [ ] Add environment variables
- [ ] Click "Save and Deploy"

---

## 📞 Need Help?

**If you get stuck:**
1. Check build logs in Cloudflare dashboard
2. Verify build command is correct
3. Ensure Node version is set
4. Review the troubleshooting section above

**Cloudflare Docs:**
https://developers.cloudflare.com/pages/get-started/git-integration/

---

**Next Step:** Go to Cloudflare dashboard and click "Connect to Git"!

**URL:** https://dash.cloudflare.com/65c12b8d31fe8a33511cca0c62f532d1/pages/view/streaming-platform-reba

🎬 **Let's connect and enable auto-deploy!** 🚀
