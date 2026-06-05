# ⚡ QUICK COMMANDS REFERENCE

**Professional Full-Stack Developer Cheat Sheet**

---

## 🚀 QUICK START (Copy & Paste)

### **Terminal 1: Backend Setup & Run**

```bash
cd e:\xampp\htdocs\streaming-platform-new\backend
npm install
cp .env.example .env
createdb streaming_platform
npx prisma migrate dev --name init
npx prisma db seed
npm run start:dev
```

### **Terminal 2: Frontend Setup & Run**

```bash
cd e:\xampp\htdocs\streaming-platform-new\frontend
npm install
cp .env.example .env.local
npm run dev
```

---

## 📋 BACKEND COMMANDS

### **Setup**
```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# Seed database
npx prisma db seed

# View database (Prisma Studio)
npx prisma studio
```

### **Development**
```bash
# Start dev server with hot reload
npm run start:dev

# Build for production
npm run build

# Start production server
npm run start:prod

# Run tests
npm test

# Run tests with coverage
npm run test:cov

# Lint code
npm run lint

# Format code
npm run format
```

### **Database**
```bash
# Create new migration
npx prisma migrate dev --name migration_name

# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# View database GUI
npx prisma studio

# Generate Prisma Client
npx prisma generate

# Validate schema
npx prisma validate
```

---

## 📋 FRONTEND COMMANDS

### **Setup**
```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local
```

### **Development**
```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test

# Run tests with coverage
npm run test:cov

# Lint code
npm run lint

# Format code
npm run format
```

---

## 🌐 API TESTING

### **Using cURL**

```bash
# Health check
curl http://localhost:3000/api/health

# Get all movies
curl http://localhost:3000/api/movies

# Get single movie
curl http://localhost:3000/api/movies/{id}

# Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"Pass123!","username":"user"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Get current user (requires token)
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3000/api/auth/me

# Get trending movies
curl http://localhost:3000/api/movies/trending

# Search movies
curl "http://localhost:3000/api/movies/search?q=avatar"

# Add to watchlist (requires auth)
curl -X POST http://localhost:3000/api/watchlist \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"movieId":"movie-id"}'
```

---

## 🐳 DOCKER COMMANDS

### **Build & Run**
```bash
# Build images
docker-compose build

# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Rebuild and restart
docker-compose up -d --build

# Remove volumes (WARNING: deletes data)
docker-compose down -v
```

---

## 🔍 DEBUGGING COMMANDS

### **Check Ports**
```bash
# Windows - Find process on port
netstat -ano | findstr :3000
netstat -ano | findstr :8080

# Kill process
taskkill /PID <PID> /F
```

### **Database**
```bash
# Test PostgreSQL connection
psql -U postgres -h localhost -c "SELECT version();"

# Connect to database
psql -U postgres -d streaming_platform

# List databases
psql -U postgres -l

# List tables
psql -U postgres -d streaming_platform -c "\dt"
```

### **Environment**
```bash
# Check environment variables
echo $env:DATABASE_URL
echo $env:JWT_SECRET

# View .env file
cat .env
cat .env.local
```

---

## 📊 MONITORING

### **Backend Logs**
```bash
# View real-time logs
npm run start:dev

# Look for:
# - Server startup message
# - Database connection status
# - Request logs
# - Error messages
```

### **Frontend Console**
```bash
# Open DevTools: F12
# Check Console tab for:
# - JavaScript errors
# - API call logs
# - React warnings
# - Network requests
```

### **Network Tab**
```bash
# DevTools > Network tab
# Monitor:
# - API request times
# - Response sizes
# - Status codes
# - Failed requests
```

---

## 🧪 TEST CREDENTIALS

```
Regular User:
Email: test@example.com
Password: password123

Admin User:
Email: admin@example.com
Password: password123
```

---

## 📱 RESPONSIVE TESTING

### **DevTools Device Emulation**
```bash
# Open DevTools: F12
# Click device toolbar icon (Ctrl+Shift+M)
# Select device:
# - iPhone 12 (390x844)
# - iPad (768x1024)
# - Desktop (1920x1080)
```

---

## 🚨 COMMON ISSUES & FIXES

### **Port Already in Use**
```bash
# Find and kill process
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### **Module Not Found**
```bash
# Reinstall dependencies
rm -r node_modules package-lock.json
npm install
npx prisma generate  # for backend
```

### **Database Connection Error**
```bash
# Verify PostgreSQL running
psql -U postgres -c "SELECT 1"

# Check DATABASE_URL
cat .env | grep DATABASE_URL

# Restart PostgreSQL service
# (Windows: Services > PostgreSQL)
```

### **API Not Responding**
```bash
# Check backend is running
curl http://localhost:3000/api/health

# Check frontend API URL
cat .env.local | grep VITE_API_URL

# Check CORS is enabled
# Look for CORS_ORIGIN in backend .env
```

---

## 📈 PERFORMANCE COMMANDS

### **Frontend**
```bash
# Build and analyze
npm run build

# Check bundle size
npm run build -- --report

# Run Lighthouse audit
# DevTools > Lighthouse tab
```

### **Backend**
```bash
# Check database query performance
# Monitor logs during npm run start:dev
# Look for query execution times

# Run tests with coverage
npm run test:cov
```

---

## 🔄 GIT COMMANDS (Optional)

```bash
# Initialize git (if needed)
git init

# Check status
git status

# Add all changes
git add .

# Commit changes
git commit -m "feat: Phase 1 setup complete"

# View log
git log --oneline -10
```

---

## 📚 USEFUL LINKS

- **Backend Swagger:** http://localhost:3000/api/docs
- **Frontend:** http://localhost:8080
- **Prisma Studio:** http://localhost:5555 (after `npx prisma studio`)
- **NestJS Docs:** https://docs.nestjs.com
- **React Docs:** https://react.dev
- **Prisma Docs:** https://www.prisma.io/docs

---

## ⏱️ TYPICAL EXECUTION TIME

| Task | Time |
|------|------|
| Backend setup | 10 min |
| Database setup | 5 min |
| Frontend setup | 10 min |
| Backend testing | 15 min |
| Frontend testing | 15 min |
| **Total** | **55 min** |

---

**Pro Tip:** Keep this file open in a terminal for quick reference! 🚀
