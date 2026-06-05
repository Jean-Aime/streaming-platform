# 🚀 QUICK START GUIDE - STREAMING PLATFORM

**Get the platform running in 15 minutes!**

---

## 📋 PREREQUISITES

- Node.js 20+ installed
- PostgreSQL 15+ installed
- Git installed
- Code editor (VS Code recommended)

---

## ⚡ QUICK START (5 MINUTES)

### **Step 1: Clone & Install**

```bash
# Navigate to project root
cd streaming-platform

# Install backend dependencies
cd streaming-platform-backend
npm install

# Install frontend dependencies
cd ../streaming-platform-frontend
npm install
```

### **Step 2: Setup Database**

```bash
# Create PostgreSQL database
createdb streaming_platform

# Navigate to backend
cd streaming-platform-backend

# Create .env file
cp .env.example .env

# Configure .env
# DATABASE_URL=postgresql://postgres:password@localhost:5432/streaming_platform
# JWT_SECRET=your-secret-key-here

# Run migrations
npx prisma migrate dev --name init

# Seed data (optional)
npx prisma db seed
```

### **Step 3: Start Backend**

```bash
cd streaming-platform-backend

# Start dev server
npm run start:dev

# Should see:
# ✅ Server running on http://localhost:3000
# ✅ Swagger docs at http://localhost:3000/api/docs
```

### **Step 4: Start Frontend**

```bash
cd streaming-platform-frontend

# Create .env.local
cp .env.example .env.local

# Start dev server
npm run dev

# Should see:
# ✅ Frontend running on http://localhost:8080
```

### **Step 5: Verify Setup**

- Frontend: http://localhost:8080
- Backend API: http://localhost:3000/api
- Swagger Docs: http://localhost:3000/api/docs

---

## 🔑 TEST CREDENTIALS

```
Email: test@example.com
Password: password123

Admin Email: admin@example.com
Password: password123
```

---

## 📁 PROJECT STRUCTURE

```
streaming-platform/
├── streaming-platform-frontend/    # React 19 + TanStack Start
├── streaming-platform-backend/     # NestJS + PostgreSQL
├── DEVELOPMENT_ROADMAP.md          # Full development plan
├── QUICK_START_GUIDE.md            # This file
└── README.md                       # Project overview
```

---

## 📚 DOCUMENTATION

- **Frontend Plan:** `streaming-platform-frontend/FRONTEND_DEVELOPMENT_PLAN.md`
- **Backend Plan:** `streaming-platform-backend/BACKEND_DEVELOPMENT_PLAN.md`
- **Full Roadmap:** `DEVELOPMENT_ROADMAP.md`

---

## 🔧 COMMON COMMANDS

### **Frontend**
```bash
cd streaming-platform-frontend

npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run linter
npm run format       # Format code
npm test             # Run tests
```

### **Backend**
```bash
cd streaming-platform-backend

npm run start:dev    # Start dev server with watch
npm run build        # Build for production
npm run start:prod   # Start production server
npm run lint         # Run linter
npm run format       # Format code
npm test             # Run tests
npm run test:e2e     # Run E2E tests
```

### **Database**
```bash
cd streaming-platform-backend

npx prisma migrate dev          # Create and run migration
npx prisma db seed              # Seed database
npx prisma studio              # Open Prisma Studio
npx prisma db push             # Push schema to database
```

---

## 🐛 TROUBLESHOOTING

### **Port Already in Use**

```bash
# Kill process on port 3000 (backend)
lsof -ti:3000 | xargs kill -9

# Kill process on port 8080 (frontend)
lsof -ti:8080 | xargs kill -9
```

### **Database Connection Error**

```bash
# Check PostgreSQL is running
psql -U postgres

# Verify DATABASE_URL in .env
# Format: postgresql://user:password@localhost:5432/database_name
```

### **Module Not Found**

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### **Prisma Client Error**

```bash
# Regenerate Prisma Client
npx prisma generate
```

---

## 📊 DEVELOPMENT PHASES

### **Phase 1: Foundation (Week 1)**
- ✅ Database setup
- ✅ Environment configuration
- ✅ Backend testing
- ✅ Frontend setup

### **Phase 2: Backend Integration (Week 2)**
- Core modules implementation
- API validation
- Error handling
- Database optimization

### **Phase 3: Frontend Excellence (Week 3)**
- Responsive design
- Feature implementation
- Performance optimization
- Testing

### **Phase 4: Optimization & Deployment (Week 4)**
- Security hardening
- Performance tuning
- Docker setup
- CI/CD pipeline

---

## 🎯 NEXT STEPS

1. **Read the full roadmap:** `DEVELOPMENT_ROADMAP.md`
2. **Follow frontend plan:** `streaming-platform-frontend/FRONTEND_DEVELOPMENT_PLAN.md`
3. **Follow backend plan:** `streaming-platform-backend/BACKEND_DEVELOPMENT_PLAN.md`
4. **Start Week 1 tasks**

---

## 📞 SUPPORT

For issues or questions:
1. Check the troubleshooting section above
2. Review the relevant development plan
3. Check Swagger documentation at `http://localhost:3000/api/docs`
4. Review error logs in console

---

## ✅ CHECKLIST

- [ ] Node.js 20+ installed
- [ ] PostgreSQL installed and running
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] Database created and migrated
- [ ] .env files configured
- [ ] Backend running on port 3000
- [ ] Frontend running on port 8080
- [ ] Can access http://localhost:8080
- [ ] Can access http://localhost:3000/api/docs
- [ ] Test login works
- [ ] Can view movies

---

**You're all set! 🎉 Start building!**

For detailed instructions, see the development plans in each directory.
