# Authentication Configuration

## Environment Variables

### Development (.env.local)
```bash
VITE_API_URL=http://localhost:3000
```

### Production (.env.production)
```bash
VITE_API_URL=https://your-backend-api.com
```

## Architecture

### Auth Context (`src/lib/auth/auth-context.tsx`)
- Centralized authentication state management
- Handles login, signup, logout operations
- Persists auth state to localStorage
- Provides loading and error states
- Uses environment variables for API URLs

### Features
- ✅ JWT token-based authentication
- ✅ Persistent sessions via localStorage
- ✅ Loading states for better UX
- ✅ Comprehensive error handling
- ✅ Environment-based API configuration
- ✅ Email validation
- ✅ Password strength requirements
- ✅ Auto-fill admin credentials (development)

## API Endpoints

### Login
```
POST /api/auth/login
Body: { email, password }
Response: { id, email, username, role, token }
```

### Register
```
POST /api/auth/register
Body: { email, password, username, firstName, lastName }
Response: { id, email, username, role, token }
```

## Error Handling

The auth context provides detailed error messages:
- 401: Invalid email or password
- 404: Service not available
- 409: Email already exists (signup)
- 400: Invalid input
- 500+: Server error

## Usage

```tsx
import { useAuth } from '@/lib/auth/auth-context';

function MyComponent() {
  const { user, isAuthenticated, login, logout, isLoading, error } = useAuth();
  
  // Use authentication state
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!isAuthenticated) return <LoginForm />;
  
  return <div>Welcome {user.name}</div>;
}
```

## Production Deployment

1. Update `VITE_API_URL` in `.env.production`
2. Ensure backend CORS allows frontend domain
3. Use HTTPS for both frontend and backend
4. Set secure cookie flags if using cookies

## Security Notes

- Tokens stored in localStorage (consider httpOnly cookies for enhanced security)
- Always use HTTPS in production
- Implement token refresh mechanism for long sessions
- Add rate limiting on backend authentication endpoints
