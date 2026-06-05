# 🔧 FIX CLOUDFLARE BUILD SETTINGS

## ❌ PROBLEM

The build is failing because Cloudflare is trying to build the entire project (backend + frontend), but we only need the frontend.

**Error:** `rimraf: not found` (backend build tool)

---

## ✅ SOLUTION - UPDATE BUILD SETTINGS

### Go to Cloudflare Dashboard:
👉 https://dash.cloudflare.com/65c12b8d31fe8a33511cca0c62f532d1/pages/view/streaming-platform-reba/settings/builds-deployments

### Update These Settings:

```
┌─────────────────────────────────────────────────────┐
│ Build command:                                      │
│ cd frontend && npm install && npm run build         │
├─────────────────────────────────────────────────────┤
│ Build output directory:                             │
│ frontend/dist                                       │
├─────────────────────────────────────────────────────┤
│ Root directory:                                     │
│ (leave empty)                                       │
└─────────────────────────────────────────────────────┘
```

---

## 📝 STEP-BY-STEP FIX

### 1. Open Build Settings
1. Go to: https://dash.cloudflare.com/65c12b8d31fe8a33511cca0c62f532d1/pages/view/streaming-platform-reba
2. Click **"Settings"** tab
3. Click **"Builds & deployments"** in the left sidebar

### 2. Edit Configuration
Scroll to **"Build configuration"** section

Click **"Edit configuration"** button

### 3. Update Build Command
**Find:** `Build command`

**Change from:**
```
npm run build
```

**Change to:**
```
cd frontend && npm install && npm run build
```

### 4. Update Build Output Directory
**Find:** `Build output directory`

**Change from:**
```
(whatever is there)
```

**Change to:**
```
frontend/dist
```

### 5. Add Environment Variable
Scroll to **"Environment variables"**

Click **"Add variable"**

```
Variable name:  NODE_VERSION
Value:          20.11.0
```

Click **"Save"**

### 6. Save Changes
Click **"Save"** button at the bottom

### 7. Retry Deployment
1. Go to **"Deployments"** tab
2. Click **"View details"** on the failed deployment
3. Click **"Retry deployment"** button

---

## 🎯 CORRECT BUILD SETTINGS

**Copy these exactly:**

```yaml
Production branch:      main
Build command:          cd frontend && npm install && npm run build
Build output:           frontend/dist
Root directory:         (empty)

Environment variables:
  NODE_VERSION:         20.11.0
```

---

## 🚀 ALTERNATIVE: Quick Deploy via Wrangler

If you want to deploy immediately while fixing settings:

```bash
cd e:\xampp\htdocs\streaming-platform-new\frontend
npm run build
wrangler pages deploy dist --project-name=streaming-platform-reba --commit-dirty=true
```

This will deploy manually right now!

---

## ✅ AFTER FIX

Once settings are updated:
1. Retry the failed deployment
2. Build should complete in ~2 minutes
3. Site will be live
4. Future `git push` will work automatically

---

**Next Action:** Click this link and update the build settings!
👉 https://dash.cloudflare.com/65c12b8d31fe8a33511cca0c62f532d1/pages/view/streaming-platform-reba/settings/builds-deployments
