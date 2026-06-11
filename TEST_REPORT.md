# Streaming Platform - Clickthrough Test Report
**Date:** June 10, 2026
**Target:** https://streaming-platform-reba.pages.dev (Production Deployment)
**Tester:** Automated page-level HTTP + content verification

---

## Summary

| Page | Route | Status | HTTP | Notes |
|------|-------|--------|------|-------|
| Homepage | `/` | PASS | 200 | Trending, New Releases, Popular, Coming Soon all render |
| Movies | `/movies` | PASS | 307 -> 200 | Genre chips (All, Action, Drama, Horror, Romance, Comedy, Sci-Fi) render |
| Series | `/series` | PASS | 200 | Continue Watching, New Episodes, Trending Series render |
| Genres | `/genres` | PASS | 200 | 8 genre cards (Action, Drama, Horror, Romance, Comedy, Sci-Fi, Originals, Documentary) render |
| Search | `/search` | PASS | 200 | Search input, default 12 results render |
| Watch Detail | `/watch/XO, Kitty` | PASS | 200 | Video player, Episodes list, Details, More Like This render |
| Watchlist | `/watchlist` | PASS | 200 | Saved titles grid renders |
| Auth | `/auth` | PASS | 200 | Login page renders |
| Profile | `/profile` | PASS | 200 | Profile page renders |
| Notifications | `/notifications` | PASS | 200 | Notifications page renders |
| Messages | `/messages` | PASS | 200 | Messages page renders |
| Admin | `/admin` | PASS | 200 | Admin dashboard renders |
| **Signup** | **`/signup`** | **FAIL** | **404** | **Route missing from deployed build (exists in source)** |

---

## Detailed Findings

### PASS: Homepage (`/`)
- **Content found:** Most Popular, New Releases, Movies and Series, Coming Soon
- **Movie titles found:** XO, Kitty; Tom Clancy's Jack Ryan; My Strange Hero
- **Language switcher:** Present (en, fr, KIN detected)
- **Behavior:** Uses `useTrendingMovies`, `useNewReleases`, `useMovies` hooks that call backend API, falls back to static `movieData` on failure

### PASS: Movies (`/movies`)
- **Content found:** Movies heading, genre filter chips (Action, Drama, Horror, Romance, Comedy, Sci-Fi)
- **Sections:** Trending Now, New Releases render when genre = "all"
- **Filter behavior:** URL search param `?genre=action` supported by code
- **Data source:** Static `movieData` (not wired to backend `/api/movies` endpoints)

### PASS: Series (`/series`)
- **Content found:** Series heading, Continue Watching, New Episodes This Week, Trending Series
- **Data source:** Static `movieData` filtered by badge text

### PASS: Genres (`/genres`)
- **Content found:** Explore Genres, all 8 genre cards with counts
- **Navigation:** Cards link to `/movies?genre=<key>`
- **Data source:** Hardcoded genre array (not wired to backend `/api/genres`)

### PASS: Search (`/search`)
- **Content found:** Search heading, search input, default results
- **Behavior:** Shows 12 items by default, filters on query input
- **Data source:** Static `movieData` (not wired to backend `/api/movies/search`)

### PASS: Watch Detail (`/watch/XO, Kitty`)
- **Content found:** Watch heading, Episodes list, Details sidebar, More Like This
- **Video player:** Configured with sample BigBuckBunny.mp4 URL
- **Translations:** Fetches `getMovieTranslation()` for title/description based on selected language
- **Data source:** Static `allItems` lookup by title (not wired to backend `/api/movies/:id`)

### PASS: Watchlist (`/watchlist`)
- **Content found:** My Watchlist, "6 titles saved for later"
- **Data source:** Static `movieData.popular.slice(0, 6)` (not wired to backend `/api/watchlist`)

### FAIL: Signup (`/signup`)
- **Issue:** Returns 404 on production deployment
- **Root cause:** Route exists in source (`src/routes/signup.tsx`) and in `routeTree.gen.ts`, but the deployed build on Cloudflare Pages does not include it
- **Impact:** Users cannot navigate to signup page directly
- **Fix:** Rebuild and redeploy frontend

---

## Backend Integration Status

| API Endpoint | Wired? | Used By |
|--------------|--------|---------|
| `GET /api/movies/trending` | Partial | `index.tsx` via `useTrendingMovies()` |
| `GET /api/movies/new-releases` | Partial | `index.tsx` via `useNewReleases()` |
| `GET /api/movies` | Partial | `index.tsx` via `useMovies()` |
| `GET /api/movies/search` | No | `search.tsx` uses static data |
| `GET /api/movies/genre/:id` | No | `movies.tsx` uses static data |
| `GET /api/series` | No | `series.tsx` uses static data |
| `GET /api/genres` | No | `genres.tsx` uses static data |
| `GET /api/watchlist` | No | `watchlist.tsx` uses static data |
| `GET /api/watch-history` | No | Not used in browse pages |

**Note:** The production build points to `VITE_API_URL=https://your-backend-api.railway.app` (placeholder). The backend is **not deployed**. The frontend gracefully falls back to static `movieData` when API calls fail.

---

## Critical Issues

1. **Signup route 404** - Route exists in source but missing from production build. Requires rebuild/redeploy.
2. **Backend not deployed** - All backend API endpoints return 404/unreachable. Frontend operates in standalone fallback mode.
3. **Placeholder API URL** - `.env.production` contains `https://your-backend-api.railway.app` which needs to be updated when backend is deployed.

## Recommendations

1. **Immediate:** Rebuild and redeploy frontend to fix `/signup` 404
2. **Short-term:** Deploy backend to Railway/Render/Fly.io and update `VITE_API_URL` in `.env.production`
3. **Medium-term:** Wire remaining pages (`movies.tsx`, `series.tsx`, `genres.tsx`, `search.tsx`, `watch.$id.tsx`, `watchlist.tsx`) to backend APIs
4. **Testing:** Add Playwright or Cypress E2E tests to catch route/build regressions before deployment

---

## Test Environment

- **OS:** Windows
- **Test Method:** HTTP status checks + HTML content string matching
- **Network:** Production Cloudflare Pages CDN
- **No backend available:** PostgreSQL not installed locally, backend placeholder URL unreachable
