# 🚀 PHASE 1: FOUNDATION - PROFESSIONAL EXECUTION GUIDE

**Status:** Ready to Execute  
**Duration:** 5 Days (40 hours)  
**Quality Standard:** Enterprise-Grade  
**Approach:** Professional Full-Stack Development

---

## 📋 PHASE 1 OVERVIEW

### **Goal**
Establish a solid foundation with:
- ✅ Database initialized and seeded
- ✅ Backend running and tested
- ✅ Frontend running without errors
- ✅ API integration ready
- ✅ Authentication working
- ✅ All systems communicating

### **Timeline**
- **Day 1-2:** Database & Environment Setup (10 hours)
- **Day 3:** Backend Testing & Validation (8 hours)
- **Day 4-5:** Frontend Setup & Testing (12 hours)

### **Success Criteria**
- Backend running on port 3000 ✅
- Frontend running on port 8080 ✅
- Database initialized with test data ✅
- Can login with test credentials ✅
- Swagger docs accessible ✅
- Zero console errors ✅

---

## 📅 DAY 1-2: DATABASE & ENVIRONMENT SETUP

### **Step 1: Backend Environment Configuration (30 minutes)**

```bash
# Navigate to backend
cd e:\xampp\htdocs\streaming-platform-new\backend

# Create .env file
cp .env.example .env
```

**Edit `.env` with these values:**

```env
# Database Configuration
DATABASE_URL=postgresql://postgres:password@localhost:5432/streaming_platform
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=streaming_platform

# JWT Configuration
JWT_SECRET=your-super-secret-key-min-32-chars-long-change-in-production
JWT_EXPIRATION=24h
JWT_REFRESH_SECRET=your-refresh-secret-key-min-32-chars-long
JWT_REFRESH_EXPIRATION=7d

# Environment
NODE_ENV=development
PORT=3000

# CORS Configuration
CORS_ORIGIN=http://localhost:8080
CORS_CREDENTIALS=true

# Bunny Stream Configuration
BUNNY_STREAM_API_KEY=your_bunny_api_key_here
BUNNY_STREAM_LIBRARY_ID=your_library_id_here
BUNNY_STREAM_REGION=us

# Redis Configuration
REDIS_URL=redis://localhost:6379
REDIS_HOST=localhost
REDIS_PORT=6379

# Logging
LOG_LEVEL=debug
LOG_FORMAT=json

# Email Configuration (Optional for Phase 1)
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=your_email@gmail.com
MAIL_PASSWORD=your_app_password
MAIL_FROM=noreply@streamingplatform.com
```

### **Step 2: Frontend Environment Configuration (15 minutes)**

```bash
# Navigate to frontend
cd e:\xampp\htdocs\streaming-platform-new\frontend

# Create .env.local file
cp .env.example .env.local
```

**Edit `.env.local`:**

```env
# API Configuration
VITE_API_URL=http://localhost:3000/api
VITE_API_TIMEOUT=30000

# App Configuration
VITE_APP_NAME=Streaming Platform
VITE_APP_VERSION=1.0.0
VITE_APP_DESCRIPTION=Professional Streaming Platform

# Environment
VITE_ENV=development
VITE_LOG_LEVEL=debug

# Features
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_NOTIFICATIONS=true
VITE_ENABLE_RECOMMENDATIONS=true

# Storage
VITE_STORAGE_KEY_PREFIX=streaming_platform_
```

### **Step 3: PostgreSQL Database Setup (20 minutes)**

**Verify PostgreSQL is running:**

```bash
# Test PostgreSQL connection
psql -U postgres -h localhost -c "SELECT version();"
```

**Create the database:**

```bash
# Create database
createdb streaming_platform

# Verify creation
psql -U postgres -l | grep streaming_platform
```

### **Step 4: Prisma Migrations (15 minutes)**

```bash
# Navigate to backend
cd e:\xampp\htdocs\streaming-platform-new\backend

# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# Verify schema
npx prisma db push
```

### **Step 5: Seed Test Data (10 minutes)**

```bash
# Seed the database with test data
npx prisma db seed
```

**Expected output:**
```
✅ Seeding database...
✅ Created 1 admin user
✅ Created 1 test user
✅ Created 10 test movies
✅ Created 5 test series
✅ Created 100 test watch history records
✅ Database seeded successfully!
```

### **Step 6: Verify Database (10 minutes)**

```bash
# Open Prisma Studio to verify data
npx prisma studio
```

**Check:**
- ✅ Users table has 2 records (admin + test user)
- ✅ Movies table has 10 records
- ✅ Series table has 5 records
- ✅ All relationships are correct

---

## 📅 DAY 3: BACKEND TESTING & VALIDATION

### **Step 1: Install Backend Dependencies (5 minutes)**

```bash
cd e:\xampp\htdocs\streaming-platform-new\backend

# Install dependencies
npm install

# Verify installation
npm list | head -20
```

### **Step 2: Start Backend Server (5 minutes)**

```bash
# Start development server
npm run start:dev
```

**Expected output:**
```
[Nest] 12345 - 06/05/2026, 1:15:00 PM     LOG [NestFactory] Starting Nest application...
[Nest] 12345 - 06/05/2026, 1:15:02 PM     LOG [InstanceLoader] TypeOrmModule dependencies initialized
[Nest] 12345 - 06/05/2026, 1:15:03 PM     LOG [InstanceLoader] AuthModule dependencies initialized
[Nest] 12345 - 06/05/2026, 1:15:04 PM     LOG [NestApplication] Nest application successfully started
[Nest] 12345 - 06/05/2026, 1:15:04 PM     LOG [NestApplication] Server is listening on port 3000
```

### **Step 3: Test API Endpoints (20 minutes)**

**Test 1: Health Check**
```bash
curl http://localhost:3000/api/health
```

**Test 2: Get Movies (No Auth)**
```bash
curl http://localhost:3000/api/movies
```

**Test 3: User Registration**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newuser@example.com",
    "password": "Password123!",
    "username": "newuser"
  }'
```

**Test 4: User Login**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

**Expected response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "test@example.com",
    "username": "testuser",
    "role": "USER"
  }
}
```

**Test 5: Get Current User (With Auth)**
```bash
curl -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  http://localhost:3000/api/auth/me
```

### **Step 4: Access Swagger Documentation (5 minutes)**

Open browser: **http://localhost:3000/api/docs**

**Verify:**
- ✅ All endpoints listed
- ✅ Auth endpoints visible
- ✅ Movie endpoints visible
- ✅ Series endpoints visible
- ✅ Can test endpoints directly from Swagger UI

### **Step 5: Test Key Endpoints (15 minutes)**

**Using Swagger UI, test:**

1. **POST /auth/register** - Create new user
2. **POST /auth/login** - Login user
3. **GET /auth/me** - Get current user (requires token)
4. **GET /movies** - Get all movies
5. **GET /movies/{id}** - Get single movie
6. **GET /movies/trending** - Get trending movies
7. **GET /series** - Get all series
8. **POST /watchlist** - Add to watchlist (requires auth)
9. **GET /watchlist** - Get user watchlist (requires auth)
10. **POST /ratings** - Rate a movie (requires auth)

### **Step 6: Verify Database Queries (10 minutes)**

```bash
# Check backend logs for query performance
# Look for:
# - Query execution times
# - N+1 query issues
# - Connection pool status
```

### **Step 7: Backend Checklist**

- [ ] Backend running on port 3000
- [ ] Swagger docs accessible
- [ ] Can register new user
- [ ] Can login with test credentials
- [ ] Can get movies list
- [ ] Can get single movie
- [ ] Can access protected endpoints with JWT
- [ ] Database queries executing < 200ms
- [ ] No console errors
- [ ] No TypeScript compilation errors

---

## 📅 DAY 4-5: FRONTEND SETUP & TESTING

### **Step 1: Install Frontend Dependencies (10 minutes)**

```bash
cd e:\xampp\htdocs\streaming-platform-new\frontend

# Install dependencies
npm install

# Verify installation
npm list | head -20
```

### **Step 2: Start Frontend Server (5 minutes)**

```bash
# Start development server
npm run dev
```

**Expected output:**
```
VITE v7.3.5  ready in 1234 ms

  ➜  Local:   http://localhost:8080/
  ➜  Network: http://192.168.x.x:8080/
  ➜  press h + enter to show help
```

### **Step 3: Verify Frontend Loads (5 minutes)**

Open browser: **http://localhost:8080**

**Verify:**
- ✅ Page loads without errors
- ✅ Sidebar visible
- ✅ Hero banner visible
- ✅ Movie cards visible
- ✅ Navigation works
- ✅ No console errors

### **Step 4: Test Authentication Flow (20 minutes)**

**Test 1: Navigate to Auth Page**
```
1. Click on "Sign In" button
2. Verify auth page loads
3. Check form validation
```

**Test 2: Login with Test Credentials**
```
Email: test@example.com
Password: password123

Expected:
- Form submits
- Loading state shows
- Redirects to home page
- User is logged in
```

**Test 3: Verify Token Storage**
```
1. Open DevTools (F12)
2. Go to Application > Local Storage
3. Verify tokens are stored:
   - streaming_platform_access_token
   - streaming_platform_refresh_token
```

**Test 4: Logout**
```
1. Click user menu
2. Click logout
3. Verify redirect to auth page
4. Verify tokens removed from storage
```

### **Step 5: Test API Integration (20 minutes)**

**Test 1: Movies List**
```
1. Navigate to home page
2. Verify movies load from backend
3. Check network tab for API calls
4. Verify response time < 200ms
```

**Test 2: Movie Details**
```
1. Click on a movie card
2. Verify movie details load
3. Check video player loads
4. Verify related movies load
```

**Test 3: Watchlist Operations**
```
1. Click "Add to Watchlist" button
2. Verify API call succeeds
3. Verify button state changes
4. Navigate to watchlist
5. Verify movie appears in list
```

**Test 4: Search Functionality**
```
1. Navigate to search page
2. Enter search term
3. Verify results load from backend
4. Verify pagination works
```

### **Step 6: Test Responsive Design (15 minutes)**

**Mobile View (< 640px):**
```
1. Open DevTools
2. Toggle device toolbar
3. Select iPhone 12
4. Verify:
   - Sidebar collapses
   - Navigation works
   - Content is readable
   - Buttons are touchable (44px+)
```

**Tablet View (640px - 1024px):**
```
1. Select iPad
2. Verify:
   - 2-column layout
   - Content readable
   - Navigation accessible
```

**Desktop View (> 1024px):**
```
1. Full screen
2. Verify:
   - 3-4 column layout
   - Hover effects work
   - All features accessible
```

### **Step 7: Test Error Handling (10 minutes)**

**Test 1: Network Error**
```
1. Open DevTools
2. Go to Network tab
3. Throttle to "Offline"
4. Try to load data
5. Verify error message shows
```

**Test 2: Invalid Credentials**
```
1. Try to login with wrong password
2. Verify error message shows
3. Verify form is not cleared
```

**Test 3: Unauthorized Access**
```
1. Try to access protected route without login
2. Verify redirect to auth page
```

### **Step 8: Frontend Checklist**

- [ ] Frontend running on port 8080
- [ ] Home page loads without errors
- [ ] Can navigate to all routes
- [ ] Can login with test credentials
- [ ] Can view movies from backend
- [ ] Can add/remove from watchlist
- [ ] Can search movies
- [ ] Responsive design works
- [ ] Error handling works
- [ ] No console errors
- [ ] No TypeScript compilation errors
- [ ] API calls show in Network tab
- [ ] Response times < 200ms

---

## 🔍 DEBUGGING TIPS (Professional Approach)

### **Backend Issues**

**Port Already in Use:**
```bash
# Find process on port 3000
netstat -ano | findstr :3000

# Kill process
taskkill /PID <PID> /F
```

**Database Connection Error:**
```bash
# Test PostgreSQL
psql -U postgres -h localhost -c "SELECT 1"

# Check DATABASE_URL
echo $env:DATABASE_URL

# Verify Prisma can connect
npx prisma db execute --stdin < "SELECT 1"
```

**Module Not Found:**
```bash
# Clear cache and reinstall
rm -r node_modules package-lock.json
npm install
npx prisma generate
```

### **Frontend Issues**

**Port Already in Use:**
```bash
# Find process on port 8080
netstat -ano | findstr :8080

# Kill process
taskkill /PID <PID> /F
```

**Module Not Found:**
```bash
# Clear cache
rm -r node_modules package-lock.json
npm install
npm run dev
```

**API Connection Error:**
```bash
# Verify backend is running
curl http://localhost:3000/api/health

# Check VITE_API_URL in .env.local
cat .env.local | grep VITE_API_URL

# Check Network tab in DevTools
# Look for failed requests to http://localhost:3000/api
```

---

## 📊 PERFORMANCE TARGETS (Phase 1)

| Metric | Target | How to Measure |
|--------|--------|----------------|
| Backend startup time | < 5 seconds | Check console output |
| API response time | < 200ms | Check Network tab |
| Frontend load time | < 3 seconds | Check Network tab |
| Database query time | < 100ms | Check backend logs |
| Bundle size | < 500KB | Run `npm run build` |
| Lighthouse score | 80+ | Run Lighthouse audit |

---

## ✅ PHASE 1 COMPLETION CHECKLIST

### **Database**
- [ ] PostgreSQL running
- [ ] Database created
- [ ] Migrations executed
- [ ] Test data seeded
- [ ] Prisma Studio accessible

### **Backend**
- [ ] Dependencies installed
- [ ] .env configured
- [ ] Server running on port 3000
- [ ] Swagger docs accessible
- [ ] All endpoints tested
- [ ] Authentication working
- [ ] Database queries < 200ms
- [ ] No errors in console

### **Frontend**
- [ ] Dependencies installed
- [ ] .env.local configured
- [ ] Server running on port 8080
- [ ] Home page loads
- [ ] All routes accessible
- [ ] API integration working
- [ ] Authentication flow working
- [ ] Responsive design verified
- [ ] No errors in console

### **Integration**
- [ ] Frontend connects to backend
- [ ] Can login with test credentials
- [ ] Can view data from backend
- [ ] Can perform CRUD operations
- [ ] Error handling works
- [ ] Performance targets met

---

## 🎯 NEXT STEPS (After Phase 1)

Once Phase 1 is complete:

1. **Review Phase 2 Plan** - Backend Integration
2. **Implement Core Modules** - Movies, Series, Watchlist
3. **Add Advanced Features** - Ratings, Comments, Recommendations
4. **Optimize Performance** - Caching, Indexing, Code Splitting
5. **Deploy to Production** - Docker, CI/CD, VPS

---

## 📞 SUPPORT

If you encounter issues:

1. Check `docs/QUICK_START_GUIDE.md` troubleshooting section
2. Review backend logs: `npm run start:dev` output
3. Check frontend console: DevTools > Console tab
4. Check Network tab for API errors
5. Verify environment variables are correct

---

**Status:** Ready to Execute Phase 1  
**Timeline:** 5 Days (40 hours)  
**Quality:** Enterprise-Grade  
**Approach:** Professional Full-Stack Development

**Let's build! 🚀**
