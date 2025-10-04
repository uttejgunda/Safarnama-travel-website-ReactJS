# MongoDB Authentication Setup

This document explains how to set up MongoDB authentication for the Wander Wise application.

## Files Created

### Database Configuration
- `lib/mongodb.js` - MongoDB connection configuration
- `models/User.js` - User schema and model
- `lib/db-utils.js` - Database utility functions
- `lib/auth-middleware.js` - Authentication middleware

### API Routes
- `app/api/auth/signup/route.js` - User registration
- `app/api/auth/login/route.js` - User login
- `app/api/auth/google/route.js` - Google OAuth login
- `app/api/auth/logout/route.js` - User logout
- `app/api/auth/me/route.js` - Get current user
- `app/api/user/profile/route.js` - User profile management

### Frontend
- `lib/auth-mongodb.jsx` - Updated auth context using MongoDB APIs

## Setup Instructions

### 1. Environment Variables

Add these to your `.env.local` file:

```bash
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/wanderwise

# JWT Secret (use a strong random string)
JWT_SECRET=f8962c4d2bfc212d118c29831756de1da6812656c0f52e2f2ea0d572af799802
```

### 2. Install and Start MongoDB

```bash
# Install MongoDB (if not already installed)
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB service
brew services start mongodb-community

# Or start manually
mongod --config /opt/homebrew/etc/mongod.conf
```

### 3. Update Your App

Replace the old auth context with the new MongoDB version:

```javascript
// In your layout.jsx or main app file
import { AuthProvider } from '@/lib/auth-mongodb'  // Use the new MongoDB auth

function App({ children }) {
  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  )
}
```

### 4. Database Features

#### User Schema
- **Name**: User's full name
- **Email**: Unique email address
- **Password**: Hashed password (bcrypt)
- **Provider**: Authentication provider (local, google, demo)
- **Avatar**: Profile picture URL
- **Preferences**: User settings (language, notifications)
- **Timestamps**: Created/updated dates

#### Security Features
- Password hashing with bcrypt (cost factor 12)
- JWT tokens with 7-day expiration
- HTTP-only cookies for token storage
- Input validation and sanitization
- Unique email constraints

#### API Endpoints

**Authentication:**
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/google` - Google OAuth login
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

**User Management:**
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

### 5. Usage Examples

#### Frontend Login
```javascript
const { signIn } = useAuth()

const handleLogin = async (email, password) => {
  const result = await signIn(email, password)
  if (result.success) {
    console.log('Login successful')
  } else {
    console.error('Login failed:', result.error)
  }
}
```

#### Frontend Signup
```javascript
const { signUp } = useAuth()

const handleSignup = async (email, password, name) => {
  const result = await signUp(email, password, name)
  if (result.success) {
    console.log('Signup successful')
  } else {
    console.error('Signup failed:', result.error)
  }
}
```

#### Google Login
```javascript
const { signInWithGoogle } = useAuth()

const handleGoogleLogin = async () => {
  const result = await signInWithGoogle()
  if (result.success) {
    console.log('Google login successful')
  } else {
    console.error('Google login failed:', result.error)
  }
}
```

### 6. Database Connection

The app will automatically:
- Connect to MongoDB when needed
- Cache connections to avoid connection limits
- Handle connection errors gracefully
- Create the `wanderwise` database automatically

### 7. Testing

You can test the API endpoints using:

```bash
# Test signup
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Test login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### 8. Migration from localStorage

The new system replaces the localStorage-based authentication. Users will need to re-register, but you can create a migration script if needed.

### 9. Production Considerations

- Use MongoDB Atlas for production
- Set strong JWT_SECRET
- Enable HTTPS
- Configure proper CORS settings
- Set up database indexes for performance
- Implement rate limiting
- Add email verification
- Set up backup strategies

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `brew services list | grep mongodb`
- Check MongoDB logs: `tail -f /opt/homebrew/var/log/mongodb/mongo.log`
- Verify connection string in `.env.local`

### Authentication Issues
- Check JWT_SECRET is set
- Verify cookies are being set
- Check browser developer tools for network errors
- Ensure API routes are accessible

### Database Issues
- Check MongoDB is accessible: `mongosh mongodb://localhost:27017/wanderwise`
- Verify user collection: `db.users.find()`
- Check indexes: `db.users.getIndexes()`
