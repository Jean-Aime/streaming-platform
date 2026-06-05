# 🗄️ DATABASE SETUP GUIDE - PHASE 1 COMPLETION

**Status:** PostgreSQL is running, but database credentials need to be verified  
**Action Required:** Update `.env` file with correct PostgreSQL credentials

---

## 🔴 CURRENT ISSUE

PostgreSQL service is running on your system, but the credentials in `.env` are not valid.

**Error:**
```
Authentication failed against database server at `localhost`
```

---

## ✅ SOLUTION: Update Database Credentials

### Step 1: Find PostgreSQL Credentials

PostgreSQL was installed with XAMPP. The default credentials are typically:

```
Host: localhost
Port: 5432
User: postgres
Password: (check XAMPP installation)
```

**Common XAMPP PostgreSQL passwords:**
- Empty (no password)
- `postgres`
- `password`
- Check XAMPP control panel for the password

### Step 2: Update `.env` File

**File:** `backend/.env`

**Current (incorrect):**
```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/streaming_platform"
```

**Update to one of these (try in order):**

**Option 1: No password**
```
DATABASE_URL="postgresql://postgres@localhost:5432/streaming_platform"
```

**Option 2: Password is 'postgres'**
```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/streaming_platform"
```

**Option 3: Password is 'password'**
```
DATABASE_URL="postgresql://postgres:password@localhost:5432/streaming_platform"
```

**Option 4: Check XAMPP Control Panel**
- Open XAMPP Control Panel
- Look at PostgreSQL module
- Click "Config" to see credentials

---

## 🚀 COMPLETE DATABASE SETUP (After Updating Credentials)

### Step 1: Create Database
```bash
cd e:\xampp\htdocs\streaming-platform-new\backend

# Push schema to database
npx prisma db push
```

**Expected Output:**
```
✓ Database created
✓ Schema pushed
```

### Step 2: Generate Prisma Client
```bash
npx prisma generate
```

**Expected Output:**
```
✓ Generated Prisma Client
```

### Step 3: Seed Test Data
```bash
npx prisma db seed
```

**Expected Output:**
```
🌱 Starting database seed...
✅ Test user created: test@example.com
✅ Categories created: 3
✅ Genres created: 3
✅ Movies created: 3
✨ Database seed completed successfully!
```

---

## 🔍 VERIFY DATABASE CONNECTION

### Test 1: Check PostgreSQL Service
```bash
# PowerShell - Check if PostgreSQL is running
Get-Service postgresql-x64-18
```

**Expected:** Status = Running

### Test 2: Test Connection with Prisma
```bash
cd backend
npx prisma db execute --stdin < nul
```

### Test 3: Open Prisma Studio
```bash
npx prisma studio
```

**Expected:** Browser opens to http://localhost:5555

---

## 📋 TROUBLESHOOTING

### Error: "Authentication failed"
**Solution:** Update DATABASE_URL with correct credentials

### Error: "Database does not exist"
**Solution:** Run `npx prisma db push` to create it

### Error: "Connection refused"
**Solution:** 
1. Check PostgreSQL service is running
2. Verify host and port in DATABASE_URL
3. Restart PostgreSQL service

### Error: "Password authentication failed"
**Solution:**
1. Verify password in DATABASE_URL
2. Check XAMPP PostgreSQL config
3. Try empty password first

---

## 📊 QUICK REFERENCE

### PostgreSQL Connection String Format
```
postgresql://[user][:password]@[host]:[port]/[database]
```

### Example Variations
```
# No password
postgresql://postgres@localhost:5432/streaming_platform

# With password
postgresql://postgres:mypassword@localhost:5432/streaming_platform

# Different user
postgresql://admin:password@localhost:5432/streaming_platform
```

---

## ✨ NEXT STEPS (After Database is Connected)

### 1. Start Backend
```bash
npm run start:dev
```

### 2. Start Frontend
```bash
cd frontend
npm run dev
```

### 3. Verify Integration
- Backend: http://localhost:3000
- Frontend: http://localhost:8080
- Swagger: http://localhost:3000/api/docs

---

## 🎯 PHASE 1 COMPLETION

Once database is connected and seeded:

✅ PostgreSQL initialized  
✅ Prisma migrations executed  
✅ Test data seeded  
✅ Backend running  
✅ Frontend running  
✅ Full-stack integration verified  

**Phase 1 Complete!** 🎉

---

**Need Help?**
1. Check XAMPP Control Panel for PostgreSQL credentials
2. Try the connection string variations above
3. Verify PostgreSQL service is running
4. Check firewall settings (port 5432)

