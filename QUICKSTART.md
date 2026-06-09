# 🚀 QUICK START GUIDE - Streaming Platform

## Prerequisites

1. **Node.js 20+** - Download from [nodejs.org](https://nodejs.org/)
2. **PostgreSQL 15+** - Download from [postgresql.org](https://www.postgresql.org/download/)
3. **Git** - Download from [git-scm.com](https://git-scm.com/)

## Quick Setup (5 Minutes)

### Step 1: Database Setup

1. Open pgAdmin or psql
2. Create database:
```sql
CREATE DATABASE streaming_platform;
```

3. Verify connection:
   - Default PostgreSQL runs on `localhost:5432`
   - Username: `postgres`
   - Password: The one you set during PostgreSQL installation

### Step 2: Configure Backend

1. Navigate to `backend` folder
2. Copy `.env.example` to `.env`
3. Update `.env` with your database credentials:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/streaming_platform"
```

### Step 3: Install Dependencies & Seed Database

**Run this command:**
```bash
.\setup-database.bat
```

This will:
- ✅ Install all backend dependencies
- ✅ Run database migrations
- ✅ Seed sample data (5 movies, 1 series, users, etc.)

### Step 4: Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Step 5: Start Development Servers

**Option A: Automated (Recommended)**
```bash
.\start-dev.bat
```

**Option B: Manual**

Terminal 1 (Backend):
```bash
cd backend
npm run start:dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

## 🎉 You're Done!

### Access the Application

- **Frontend:** http://localhost:8080
- **Backend API:** http://localhost:3000
- **API Documentation:** http://localhost:3000/api/docs

### Test Credentials

**Regular User:**
- Email: `test@example.com`
- Password: `password123`

**Admin User:**
- Email: `admin@example.com`
- Password: `password123`

## 📋 Available Features

✅ **User Features:**
- Browse movies and series
- Search and filter content
- Watch trailers
- Add to watchlist
- Rate and review movies
- View watch history
- Multi-language support (EN, FR, ES, DE)

✅ **Admin Features:**
- Dashboard with analytics
- User management
- Content management (CRUD movies)
- View statistics

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Movies
- `GET /api/movies` - Get all movies (paginated)
- `GET /api/movies/trending` - Get trending movies
- `GET /api/movies/new-releases` - Get new releases
- `GET /api/movies/:id` - Get movie details
- `GET /api/movies/search?q=query` - Search movies

### Watchlist
- `GET /api/watchlist` - Get user watchlist
- `POST /api/watchlist` - Add to watchlist
- `DELETE /api/watchlist/:movieId` - Remove from watchlist

### More endpoints at: http://localhost:3000/api/docs

## 🐛 Troubleshooting

### Database Connection Error

**Problem:** Can't connect to database

**Solution:**
1. Make sure PostgreSQL is running
2. Check your `.env` file has correct credentials
3. Verify database exists:
```sql
\l  -- in psql to list databases
```

### Port Already in Use

**Problem:** Port 3000 or 8080 already in use

**Solution:**
```bash
# Windows - Kill process on port
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Module Not Found

**Problem:** Import errors

**Solution:**
```bash
# Delete node_modules and reinstall
cd backend
rmdir /s /q node_modules
npm install

cd ../frontend
rmdir /s /q node_modules
npm install
```

### Prisma Client Error

**Problem:** Prisma client not generated

**Solution:**
```bash
cd backend
npx prisma generate
npx prisma migrate dev
```

## 📚 Project Structure

```
streaming-platform-new/
├── backend/           # NestJS Backend
│   ├── src/          # Source code
│   ├── prisma/       # Database schema & migrations
│   └── .env          # Environment variables
├── frontend/         # React Frontend
│   ├── src/          # Source code
│   └── .env.local    # Environment variables
├── docs/             # Documentation
├── setup-database.bat  # Database setup script
└── start-dev.bat       # Start both servers
```

## 🔄 Development Workflow

### Adding New Movies (Manual via API)

```bash
POST http://localhost:3000/api/admin/movies
Authorization: Bearer YOUR_ADMIN_TOKEN
Content-Type: application/json

{
  "title": "New Movie",
  "description": "Description here",
  "posterUrl": "https://example.com/poster.jpg",
  "bannerUrl": "https://example.com/banner.jpg",
  "duration": 120,
  "releaseDate": "2024-01-01",
  "director": "Director Name",
  "cast": ["Actor 1", "Actor 2"],
  "language": "en",
  "genreIds": ["genre-id-here"]
}
```

### Resetting Database

```bash
cd backend
npx prisma migrate reset
npx prisma db seed
```

## 🎬 Next Steps

1. **Explore the Application**
   - Try logging in with test credentials
   - Browse movies and series
   - Add items to watchlist
   - Rate and review content

2. **Check API Documentation**
   - Visit http://localhost:3000/api/docs
   - Test endpoints with Swagger UI

3. **Development**
   - Backend code in `backend/src/`
   - Frontend code in `frontend/src/`
   - Make changes and see hot reload

## 📞 Support

- Check [DEVELOPMENT_ROADMAP.md](./docs/DEVELOPMENT_ROADMAP.md) for detailed development plan
- See [IMPLEMENTATION_CHECKLIST.md](./docs/IMPLEMENTATION_CHECKLIST.md) for progress tracking
- Review backend plan: [backend/BACKEND_DEVELOPMENT_PLAN.md](./backend/BACKEND_DEVELOPMENT_PLAN.md)
- Review frontend plan: [frontend/FRONTEND_DEVELOPMENT_PLAN.md](./frontend/FRONTEND_DEVELOPMENT_PLAN.md)

## ✨ Happy Coding!

You now have a fully functional streaming platform with:
- ✅ Working backend API
- ✅ Real database with sample data
- ✅ Frontend fetching real data
- ✅ Authentication system
- ✅ Admin dashboard
- ✅ Modern UI/UX

Start building amazing features! 🚀
