# Streaming Platform Backend

Professional NestJS backend for a Netflix-inspired streaming platform with secure video streaming, user authentication, and admin dashboard.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Bun (optional, but recommended)

### Installation

1. **Clone and setup**
```bash
cd streaming-platform-backend
bun install
# or npm install
```

2. **Configure environment**
```bash
cp .env.example .env
```

Edit `.env` with your database credentials:
```
DATABASE_URL="postgresql://user:password@localhost:5432/streaming_platform"
JWT_SECRET="your-super-secret-jwt-key"
```

3. **Setup database**
```bash
bun run prisma migrate dev
# or npx prisma migrate dev
```

4. **Start development server**
```bash
bun run start:dev
# or npm run start:dev
```

Server runs on `http://localhost:3000`

## 📚 API Documentation

Swagger API docs available at: `http://localhost:3000/api/docs`

## 🏗️ Project Structure

```
src/
├── auth/              # Authentication & JWT
├── users/             # User management
├── movies/            # Movie catalog
├── series/            # TV series
├── categories/        # Content categories
├── genres/            # Genre management
├── watch-history/     # User watch tracking
├── watchlist/         # User watchlists
├── ratings/           # Movie ratings
├── comments/          # User comments
├── ads/               # Ad management
├── analytics/         # Platform analytics
├── notifications/     # User notifications
├── prisma/            # Database service
└── main.ts            # Application entry
```

## 🔐 Authentication

JWT-based authentication with:
- User registration & login
- Password hashing with bcrypt
- Token refresh mechanism
- Protected routes with `@UseGuards(JwtAuthGuard)`

### Example Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

Response:
```json
{
  "id": "user-id",
  "email": "user@example.com",
  "username": "username",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## 🎬 Core Modules

### Movies
- CRUD operations
- Search & filtering
- Trending & new releases
- Genre-based browsing
- View tracking

### Users
- Profile management
- User statistics
- Admin user management

### Watch History
- Track watched content
- Continue watching
- Watch time analytics

### Watchlist
- Add/remove from list
- User watchlist retrieval
- Watchlist status checking

### Ratings & Comments
- Movie ratings (1-10)
- User comments
- Comment management

### Ads
- Ad management
- Impression tracking
- Click tracking
- Ad statistics

### Analytics
- Dashboard statistics
- Top movies
- Watch time metrics
- User growth tracking

## 📊 Database Schema

Key models:
- **User** - User accounts & profiles
- **Movie** - Movie metadata
- **Series** - TV series
- **Episode** - Series episodes
- **Category** - Content categories
- **Genre** - Genre tags
- **WatchHistory** - User watch tracking
- **Watchlist** - User watchlists
- **Rating** - Movie ratings
- **Comment** - User comments
- **Ad** - Advertisement management
- **Notification** - User notifications
- **Analytics** - Platform statistics

## 🔄 API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/refresh` - Refresh token

### Movies
- `GET /api/movies` - Get all movies
- `GET /api/movies/:id` - Get movie details
- `GET /api/movies/trending` - Get trending movies
- `GET /api/movies/new-releases` - Get new releases
- `GET /api/movies/search?q=query` - Search movies
- `POST /api/movies` - Create movie (admin)
- `PUT /api/movies/:id` - Update movie (admin)
- `DELETE /api/movies/:id` - Delete movie (admin)

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `GET /api/users/:id` - Get user by ID

### Watchlist
- `GET /api/watchlist` - Get user watchlist
- `POST /api/watchlist` - Add to watchlist
- `DELETE /api/watchlist/:movieId` - Remove from watchlist

### Watch History
- `GET /api/watch-history` - Get watch history
- `POST /api/watch-history` - Add to history
- `GET /api/watch-history/continue-watching` - Get continue watching

### Ratings
- `POST /api/ratings` - Rate a movie
- `GET /api/ratings/movie/:movieId` - Get movie ratings
- `GET /api/ratings/user/:movieId` - Get user rating

### Comments
- `GET /api/comments/movie/:movieId` - Get movie comments
- `POST /api/comments` - Create comment
- `DELETE /api/comments/:id` - Delete comment

### Analytics
- `GET /api/analytics/dashboard` - Dashboard stats
- `GET /api/analytics/top-movies` - Top movies
- `GET /api/analytics/watch-time` - Watch time stats
- `GET /api/analytics/user-growth` - User growth

## 🔐 Security Features

- ✅ JWT authentication
- ✅ Password hashing (bcrypt)
- ✅ CORS protection
- ✅ Input validation (class-validator)
- ✅ Rate limiting ready
- ✅ Environment variable protection

## 🚀 Deployment

### Docker
```bash
docker build -t streaming-backend .
docker run -p 3000:3000 --env-file .env streaming-backend
```

### Production
```bash
bun run build
bun run start:prod
```

## 📝 Environment Variables

```
DATABASE_URL=postgresql://user:password@host:5432/db
JWT_SECRET=your-secret-key
JWT_EXPIRATION=24h
NODE_ENV=production
PORT=3000
FRONTEND_URL=https://yourdomain.com
BUNNY_STREAM_API_KEY=your-api-key
BUNNY_STREAM_LIBRARY_ID=your-library-id
```

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit PR

## 📄 License

MIT
