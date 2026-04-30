# Property Listing Manager - Complete Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [System Architecture](#system-architecture)
3. [Technology Stack Details](#technology-stack-details)
4. [Database Schema](#database-schema)
5. [API Documentation](#api-documentation)
6. [Frontend Components](#frontend-components)
7. [Authentication System](#authentication-system)
8. [File Structure](#file-structure)
9. [Setup & Installation](#setup--installation)
10. [Environment Variables](#environment-variables)
11. [Features Documentation](#features-documentation)
12. [Error Handling](#error-handling)

---

## Project Overview

### Purpose
A full-stack web application for property listing management where users can:
- Browse and search properties
- List properties for sale/rent
- Place bids on properties
- Manage their property portfolio
- View seller contact information
- Access an admin panel

### Key Characteristics
- **Real-time Operations**: Live property listings and bid management
- **Role-Based Access**: Flexible user roles (admin, seller, buyer, user)
- **Multi-Media Support**: Image upload and gallery management
- **Location-Based**: Google Maps integration for property locations
- **Responsive Design**: Mobile and desktop optimized UI
- **Dark Mode**: Theme toggle support

---

## System Architecture

### Architecture Diagram
```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React + TypeScript)             │
│  - Pages: Home, Login, Register, Dashboard, PropertyDetails  │
│  - Components: Navbar, ProtectedRoute, Search, Filters       │
│  - State: AuthContext, ThemeContext                          │
│  - Styling: Tailwind CSS + Dark Mode                         │
└──────────────────────────┬──────────────────────────────────┘
                           │ Axios HTTP Requests
                           │ JWT Bearer Token
┌──────────────────────────▼──────────────────────────────────┐
│              Backend (Node.js + Express)                     │
│  - Routes: /auth, /properties, /bids, /users               │
│  - Middleware: JWT Auth, Multer for uploads                │
│  - Controllers: Business Logic Layer                        │
│  - Config: Database, Passport, Environment                 │
└──────────────────────────┬──────────────────────────────────┘
                           │ Mongoose ODM
                           │ Query/Mutation
┌──────────────────────────▼──────────────────────────────────┐
│        Database (MongoDB Atlas)                             │
│  - Collections: users, properties, bids                     │
│  - Indexes: email, phone, property location               │
│  - Relationships: Foreign Keys via ObjectId                │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow
1. **Frontend → Backend**: User submits form → API request with JWT token
2. **Backend Processing**: Middleware validates JWT → Controller processes → Database query
3. **Backend → Frontend**: Response with data/error → JSON format
4. **Frontend Display**: State update → Component re-render

---

## Technology Stack Details

### Frontend Dependencies

#### Core Framework
| Package | Version | Purpose |
|---------|---------|---------|
| react | 19.2.4 | UI framework |
| react-dom | 19.2.4 | DOM rendering |
| typescript | 6.0.2 | Type safety |
| vite | 8.0.4 | Build tool |

#### Routing & State
| Package | Version | Purpose |
|---------|---------|---------|
| react-router-dom | 6.22.3 | Client-side routing |
| (Context API) | - | State management |

#### HTTP & Data
| Package | Version | Purpose |
|---------|---------|---------|
| axios | 1.6.7 | HTTP requests |
| jwt-decode | 4.0.0 | Decode JWT tokens |

#### UI & Styling
| Package | Version | Purpose |
|---------|---------|---------|
| tailwindcss | 4.2.2 | CSS framework |
| lucide-react | 0.344.0 | Icons |
| react-toastify | 10.0.5 | Notifications |

#### Media & Maps
| Package | Version | Purpose |
|---------|---------|---------|
| react-dropzone | 14.2.3 | File uploads |
| @googlemaps/react-wrapper | 1.1.35 | Google Maps |

### Backend Dependencies

#### Core Framework
| Package | Version | Purpose |
|---------|---------|---------|
| express | 4.18.2 | Web framework |
| nodejs | 24.11.1 | Runtime |

#### Database
| Package | Version | Purpose |
|---------|---------|---------|
| mongoose | 7.5.0 | ODM for MongoDB |
| mongodb | - | Database driver |

#### Authentication
| Package | Version | Purpose |
|---------|---------|---------|
| jsonwebtoken | 9.0.2 | JWT creation/verification |
| bcryptjs | 2.4.3 | Password hashing |
| passport | 0.7.0 | Auth middleware |
| passport-google-oauth20 | 2.0.0 | Google OAuth |

#### Utilities
| Package | Version | Purpose |
|---------|---------|---------|
| cors | 2.8.5 | Cross-origin requests |
| dotenv | 16.3.1 | Environment variables |
| multer | 1.4.5-lts.1 | File uploads |
| nodemailer | 6.9.5 | Email notifications |
| express-session | 1.19.0 | Session management |

#### Development
| Package | Version | Purpose |
|---------|---------|---------|
| nodemon | 3.0.1 | Auto-reload |

---

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (unique, sparse),
  phone: String (unique, sparse),
  password: String (optional),
  avatar: String,
  role: String (enum: ['admin', 'seller', 'buyer', 'user']),
  isVerified: Boolean (default: false),
  verificationToken: String,
  resetPasswordToken: String,
  resetPasswordExpires: Date,
  createdAt: Date (default: now),
  updatedAt: Date (default: now)
}
```

**Indexes**
- `email` (unique)
- `phone` (unique)
- `createdAt` (for sorting)

### Property Collection
```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String (required),
  price: Number (required),
  location: String (required),
  latitude: Number,
  longitude: Number,
  images: [String] (array of image URLs),
  type: String (enum: ['house', 'apartment', 'condo', 'land', 'commercial']),
  status: String (enum: ['available', 'sold', 'rented'], default: 'available'),
  bedrooms: Number,
  bathrooms: Number,
  area: Number,
  amenities: [String],
  yearBuilt: Number,
  createdBy: ObjectId (ref: User),
  createdAt: Date (default: now),
  updatedAt: Date (default: now)
}
```

**Indexes**
- `createdBy` (for user queries)
- `location` (for location-based search)
- `price` (for price filtering)
- `type` (for property type filtering)

### Bid Collection
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: User, required),
  property: ObjectId (ref: Property, required),
  amount: Number (required),
  status: String (enum: ['pending', 'accepted', 'rejected'], default: 'pending'),
  date: Date (default: now)
}
```

**Indexes**
- `property` (for getting bids per property)
- `user` (for getting user's bids)

---

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Header
```
Authorization: Bearer <JWT_TOKEN>
```

### Response Format
```json
{
  "success": true,
  "data": { ... },
  "error": null
}
```

### Error Response Format
```json
{
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

---

## Authentication Routes (`/api/auth`)

### 1. Register User
**Endpoint**: `POST /register`

**Request Body**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "role": "buyer" | "seller"
}
```

**Response** (201)
```json
{
  "message": "User registered successfully!"
}
```

**Error Responses**
- 400: Email/phone already registered
- 400: Email or phone required
- 400: Duplicate key error

---

### 2. Login User
**Endpoint**: `POST /login`

**Request Body**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response** (200)
```json
{
  "user": {
    "_id": "userId",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "buyer"
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Error Responses**
- 400: Invalid email/password
- 404: User not found

---

### 3. Verify Email
**Endpoint**: `GET /verify-email?token=<token>`

**Response** (200)
```json
{
  "message": "Email verified"
}
```

---

### 4. Forgot Password
**Endpoint**: `POST /forgot-password`

**Request Body**
```json
{
  "email": "john@example.com"
}
```

**Response** (200)
```json
{
  "message": "Password reset email sent"
}
```

---

### 5. Reset Password
**Endpoint**: `POST /reset-password`

**Request Body**
```json
{
  "token": "resetToken",
  "newPassword": "newPassword123"
}
```

**Response** (200)
```json
{
  "message": "Password reset successfully"
}
```

---

### 6. Google OAuth
**Endpoint**: `GET /google`

Redirects to Google login page. After authentication, redirects back with JWT token.

---

## Property Routes (`/api/properties`)

### 1. Get All Properties
**Endpoint**: `GET /`

**Query Parameters**
```
?search=villa
&type=house
&minPrice=1000
&maxPrice=50000
&location=New York
&page=1
&limit=10
```

**Response** (200)
```json
{
  "properties": [
    {
      "_id": "propertyId",
      "title": "Beautiful House",
      "price": 50000,
      "location": "New York",
      "type": "house",
      "status": "available",
      "images": ["url1", "url2"],
      "createdBy": {
        "_id": "userId",
        "name": "John",
        "email": "john@example.com",
        "phone": "1234567890"
      },
      "bedrooms": 3,
      "bathrooms": 2,
      "area": 2000
    }
  ],
  "totalPages": 5,
  "currentPage": 1
}
```

---

### 2. Get Property by ID
**Endpoint**: `GET /:id`

**Response** (200)
```json
{
  "_id": "propertyId",
  "title": "Beautiful House",
  "description": "Detailed description",
  "price": 50000,
  "location": "New York",
  "latitude": 40.7128,
  "longitude": -74.0060,
  "type": "house",
  "status": "available",
  "bedrooms": 3,
  "bathrooms": 2,
  "area": 2000,
  "amenities": ["pool", "garden"],
  "images": ["url1", "url2"],
  "createdBy": {
    "_id": "userId",
    "name": "John",
    "email": "john@example.com",
    "phone": "1234567890"
  }
}
```

**Error Responses**
- 404: Property not found

---

### 3. Create Property
**Endpoint**: `POST /`

**Required Auth**: Yes (Bearer Token)

**Request Body** (Form Data)
```
- title: "Beautiful House" (text)
- description: "Detailed description" (text)
- price: 50000 (number)
- location: "New York" (text)
- latitude: 40.7128 (number)
- longitude: -74.0060 (number)
- type: "house" (text)
- bedrooms: 3 (number)
- bathrooms: 2 (number)
- area: 2000 (number)
- amenities: "pool,garden" (text, comma-separated)
- images: [file1, file2] (multiple files)
```

**Response** (201)
```json
{
  "_id": "propertyId",
  "title": "Beautiful House",
  "description": "Detailed description",
  "price": 50000,
  "location": "New York",
  "type": "house",
  "createdBy": "userId",
  "images": ["uploads/1234567890.jpg"],
  "amenities": ["pool", "garden"]
}
```

**Error Responses**
- 401: Unauthorized
- 400: Validation error

---

### 4. Update Property
**Endpoint**: `PUT /:id`

**Required Auth**: Yes (Bearer Token)
**Authorization**: Property owner or admin only

**Request Body** (Same fields as create, all optional)

**Response** (200): Updated property object

**Error Responses**
- 401: Unauthorized
- 403: Access denied
- 404: Property not found

---

### 5. Delete Property
**Endpoint**: `DELETE /:id`

**Required Auth**: Yes (Bearer Token)
**Authorization**: Property owner or admin only

**Response** (200)
```json
{
  "message": "Property deleted successfully"
}
```

**Error Responses**
- 401: Unauthorized
- 403: Access denied
- 404: Property not found

---

### 6. Get My Properties
**Endpoint**: `GET /my`

**Required Auth**: Yes (Bearer Token)

**Response** (200)
```json
{
  "properties": [
    { /* property objects */ }
  ]
}
```

---

## Bid Routes (`/api/bids`)

### 1. Place Bid
**Endpoint**: `POST /`

**Required Auth**: Yes

**Request Body**
```json
{
  "propertyId": "propertyId",
  "amount": 45000
}
```

**Response** (201)
```json
{
  "_id": "bidId",
  "property": "propertyId",
  "user": "userId",
  "amount": 45000,
  "status": "pending"
}
```

---

### 2. Get Property Bids
**Endpoint**: `GET /property/:id`

**Required Auth**: Yes

**Response** (200)
```json
{
  "bids": [
    {
      "_id": "bidId",
      "amount": 45000,
      "status": "pending",
      "user": { "name": "John", "email": "john@example.com" }
    }
  ]
}
```

---

### 3. Update Bid
**Endpoint**: `PUT /:id`

**Required Auth**: Yes

**Request Body**
```json
{
  "amount": 46000,
  "status": "accepted" | "rejected"
}
```

---

### 4. Delete Bid
**Endpoint**: `DELETE /:id`

**Required Auth**: Yes

**Response** (200)
```json
{
  "message": "Bid deleted successfully"
}
```

---

## User Routes (`/api/users`)

### 1. Get All Users
**Endpoint**: `GET /`

**Required Auth**: Yes (Admin only)

**Response** (200)
```json
{
  "users": [
    {
      "_id": "userId",
      "name": "John",
      "email": "john@example.com",
      "role": "buyer"
    }
  ]
}
```

---

### 2. Get User by ID
**Endpoint**: `GET /:id`

**Response** (200)
```json
{
  "_id": "userId",
  "name": "John",
  "email": "john@example.com",
  "phone": "1234567890",
  "role": "buyer",
  "createdAt": "2026-04-13T00:00:00Z"
}
```

---

### 3. Update User Profile
**Endpoint**: `PUT /:id`

**Required Auth**: Yes (Own profile or admin)

**Request Body**
```json
{
  "name": "John Updated",
  "phone": "9876543210",
  "avatar": "avatar_url"
}
```

**Response** (200): Updated user object

---

## Frontend Components

### Page Structure

#### 1. Home Page (`/src/pages/Home.tsx`)
- Displays featured properties
- Search bar with filters
- Property grid with cards
- Location-based sorting

**Features**
- Display properties with images
- Quick view property details
- Add to favorites
- Search and filter functionality

#### 2. Login Page (`/src/pages/Login.tsx`)
- Email/password login form
- Google OAuth button
- Register link
- Error messages
- Loading state

#### 3. Register Page (`/src/pages/Register.tsx`)
- User registration form
- Email/phone input fields
- Role selection (buyer/seller)
- Validation messages
- Auto-redirect on success

#### 4. Dashboard (`/src/pages/Dashboard.tsx`)
- User's profile information
- My Properties section
- My Bids section
- Favorites list
- Statistics

**Actions**
- View, edit, delete properties
- Manage bids
- View bid history
- Property analytics

#### 5. Property Details (`/src/pages/PropertyDetails.tsx`)
- Full property information
- Image gallery/carousel
- Location map
- Seller contact information
- Bidding interface
- Amenities list
- Property specs

#### 6. Add Property (`/src/pages/AddProperty.tsx`)
- Form to create new property
- Image upload (Dropzone)
- Location picker
- Map integration
- Form validation
- Preview before submit

#### 7. Edit Property (`/src/pages/EditProperty.tsx`)
- Edit existing property details
- Manage images (add/remove)
- Update location
- Change status
- Reorder images

#### 8. Admin Panel (`/src/pages/AdminPanel.tsx`)
- User management
- Property management
- Bid management
- System statistics
- Delete permissions

### Components

#### Navbar Component (`Navbar.tsx`)
- Navigation links
- User menu
- Dark mode toggle
- Search bar
- Responsive menu

#### ProtectedRoute Component (`ProtectedRoute.tsx`)
- Route protection based on auth
- Admin-only routes
- Redirect to login if unauthorized

### Context Providers

#### AuthContext (`context/AuthContext.tsx`)
**State**
```typescript
{
  user: User | null,
  token: string | null,
  isLoading: boolean
}
```

**Functions**
- `login(email, password)`: Authenticate user
- `register(data)`: Create new account
- `logout()`: Clear auth state
- `getCurrentUser()`: Fetch user info

#### ThemeContext (`context/ThemeContext.tsx`)
**State**
```typescript
{
  isDarkMode: boolean
}
```

**Functions**
- `toggleTheme()`: Switch dark/light mode
- `setTheme(isDark)`: Set specific theme

---

## Authentication System

### JWT Flow
```
1. User enters credentials
     ↓
2. Backend validates credentials
     ↓
3. Backend generates JWT token (expires in 7 days)
     ↓
4. Frontend stores token in localStorage
     ↓
5. Frontend sends token in Authorization header
     ↓
6. Backend validates token on protected routes
     ↓
7. If valid → Process request
   If invalid → Return 401 error
```

### Token Structure
```javascript
Header: {
  "alg": "HS256",
  "typ": "JWT"
}

Payload: {
  "_id": "userId",
  "name": "John",
  "email": "john@example.com",
  "role": "buyer",
  "iat": 1681234567,
  "exp": 1681839367
}

Signature: HMAC SHA256(header + payload, JWT_SECRET)
```

### Authentication Middleware
```javascript
const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization').replace('Bearer ', '');
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findOne({ _id: decoded._id });
    if (!user) throw new Error('User not found');
    req.user = user;
    next();
  } catch (e) {
    res.status(401).send({ error: 'Please authenticate.' });
  }
};
```

### Session Management
- **Duration**: 7 days
- **Storage**: localStorage on frontend
- **Refresh**: User must re-login after expiry
- **Logout**: Clear localStorage

---

## File Structure

```
property-SAM/
├── README.md                          # Main project README
├── DOCUMENTATION.md                   # This file
│
├── property/
│   │
│   ├── server/                        # Backend application
│   │   ├── server.js                  # Entry point, Express setup
│   │   ├── package.json               # Dependencies
│   │   ├── .env                       # Environment variables
│   │   │
│   │   ├── config/
│   │   │   ├── database.js            # MongoDB connection
│   │   │   └── passport.js            # Passport configuration
│   │   │
│   │   ├── middleware/
│   │   │   └── auth.js                # JWT authentication
│   │   │
│   │   ├── models/
│   │   │   ├── User.js                # User schema
│   │   │   ├── Property.js            # Property schema
│   │   │   └── Bid.js                 # Bid schema
│   │   │
│   │   ├── controllers/
│   │   │   ├── authController.js      # Auth logic
│   │   │   ├── propertyController.js  # Property CRUD
│   │   │   ├── bidController.js       # Bid management
│   │   │   └── userController.js      # User management
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.js                # Auth endpoints
│   │   │   ├── properties.js          # Property endpoints
│   │   │   ├── bids.js                # Bid endpoints
│   │   │   └── users.js               # User endpoints
│   │   │
│   │   └── uploads/                   # Property images storage
│   │
│   └── client/                        # Frontend application
│       ├── index.html                 # HTML entry point
│       ├── package.json               # Dependencies
│       ├── .env                       # Environment variables
│       ├── vite.config.ts             # Vite configuration
│       ├── tsconfig.json              # TypeScript config
│       ├── tailwind.config.js         # Tailwind CSS config
│       ├── postcss.config.js          # PostCSS config
│       │
│       ├── public/                    # Static assets
│       │
│       ├── src/
│       │   ├── main.tsx               # React entry point
│       │   ├── App.tsx                # Main App component
│       │   ├── App.css                # App styles
│       │   ├── index.css              # Global styles
│       │   │
│       │   ├── pages/
│       │   │   ├── Home.tsx
│       │   │   ├── Login.tsx
│       │   │   ├── Register.tsx
│       │   │   ├── Dashboard.tsx
│       │   │   ├── PropertyDetails.tsx
│       │   │   ├── AddProperty.tsx
│       │   │   ├── EditProperty.tsx
│       │   │   └── AdminPanel.tsx
│       │   │
│       │   ├── components/
│       │   │   ├── Navbar.tsx
│       │   │   └── ProtectedRoute.tsx
│       │   │
│       │   ├── context/
│       │   │   ├── AuthContext.tsx
│       │   │   └── ThemeContext.tsx
│       │   │
│       │   └── assets/                # Images and media
│       │
│       └── dist/                      # Production build output
```

---

## Setup & Installation

### Prerequisites
- Node.js v24.11.1+
- npm v10+
- MongoDB Atlas account
- Git

### Step 1: Clone Project
```bash
cd property-SAM
```

### Step 2: Install Backend Dependencies
```bash
cd property/server
npm install
```

### Step 3: Install Frontend Dependencies
```bash
cd ../client
npm install
```

### Step 4: Configure Environment Variables
See [Environment Variables](#environment-variables) section

### Step 5: Start Development Servers

**Terminal 1 - Backend**
```bash
cd property/server
npm start
# Server runs on http://localhost:5000
```

**Terminal 2 - Frontend**
```bash
cd property/server/client
npm run dev
# App runs on http://localhost:5173
```

### Step 6: Access Application
```
http://localhost:5173
```

---

## Environment Variables

### Backend (.env)
```env
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/property-db
DB_NAME=property-db

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this

# Server
PORT=5000
NODE_ENV=development
SESSION_SECRET=your_session_secret_key

# Frontend URL
FRONTEND_URL=http://localhost:5173

# Google OAuth (Optional)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Email Configuration (Optional)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Google Maps (Optional)
GOOGLE_MAPS_API_KEY=your_google_maps_key
```

### Frontend (.env)
```env
# API Configuration
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_key
```

---

## Features Documentation

### 1. User Authentication
- Email/Phone registration
- Secure password hashing (bcryptjs)
- JWT token-based authentication
- Email verification (optional)
- Password reset functionality
- Google OAuth integration (optional)

### 2. Property Management
- Create property listings with multiple images
- Update property details and images
- Delete property (owner or admin)
- Search properties by title/description
- Filter by location, price, type
- View detailed property information
- Property status management (available/sold/rented)

### 3. Image Management
- Upload multiple images per property
- Drag-and-drop interface (React Dropzone)
- Image reordering
- Delete individual images
- Image preview before upload
- Stored in `/uploads` directory

### 4. Bidding System
- Place bids on properties
- View bids for each property
- Update bid amount
- Bid status management (pending/accepted/rejected)
- Bid history tracking

### 5. Search & Filters
- Full-text search (title, description)
- Price range filtering
- Location-based search
- Property type filtering
- Pagination support
- Sorting by date

### 6. Location Integration
- Google Maps API integration
- Property location picker
- Map display on property details
- Latitude/longitude storage
- Location-based search

### 7. User Dashboard
- View user profile
- My Properties section
- My Bids section
- Property statistics
- Favorites management

### 8. Admin Panel
- View all users
- View all properties
- View all bids
- System statistics
- Admin actions (edit/delete)

### 9. Theme Support
- Dark mode toggle
- Light mode support
- Persistent theme preference
- Smooth transitions

### 10. Responsive Design
- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Touch-friendly interface
- Optimized for all screen sizes

---

## Error Handling

### HTTP Status Codes
| Code | Meaning | Common Cause |
|------|---------|-------------|
| 200 | OK | Successful request |
| 201 | Created | Resource created |
| 400 | Bad Request | Invalid input data |
| 401 | Unauthorized | Missing/invalid token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Internal error |

### Error Response Format
```json
{
  "error": "Error message",
  "details": "Additional details if available"
}
```

### Common Errors & Solutions

#### Authentication Errors
```
Error: "Please authenticate"
Cause: Missing or invalid JWT token
Solution: Re-login and get new token
```

#### Validation Errors
```
Error: "Email or phone number is required"
Cause: Missing required field
Solution: Provide both fields
```

#### Access Denied
```
Error: "Access denied"
Cause: User doesn't have permission
Solution: Login with appropriate role or contact admin
```

#### Duplicate Entry
```
Error: "Email already registered"
Cause: Email exists in database
Solution: Use different email or reset password
```

---

## Testing API Endpoints

### Using cURL

#### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "role": "buyer"
  }'
```

#### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

#### Get All Properties
```bash
curl http://localhost:5000/api/properties
```

#### Create Property (with auth)
```bash
curl -X POST http://localhost:5000/api/properties \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Beautiful House",
    "description": "Amazing property",
    "price": 50000,
    "location": "New York",
    "type": "house",
    "bedrooms": 3
  }'
```

---

## Performance Optimization

### Frontend
- Code splitting with Vite
- Tree shaking
- Image optimization
- Lazy loading routes
- Minification

### Backend
- Database indexing
- Query optimization
- Pagination
- Response compression
- Caching strategies

### Database
- Indexes on frequently queried fields
- Connection pooling
- Query optimization
- Document design

---

## Security Considerations

1. **Password Security**: Bcryptjs with salt rounds
2. **JWT Security**: Secret key rotation recommended
3. **CORS**: Limited to trusted domains
4. **Input Validation**: Server-side validation
5. **File Upload**: Type and size validation
6. **Error Messages**: Avoid exposing sensitive info
7. **HTTPS**: Use in production
8. **Helmet.js**: Recommended for security headers

---

## Deployment Checklist

- [ ] Update environment variables for production
- [ ] Set JWT_SECRET to strong random value
- [ ] Configure MongoDB Atlas firewall
- [ ] Update CORS origin to production domain
- [ ] Set NODE_ENV=production
- [ ] Configure email credentials
- [ ] Setup Google OAuth credentials
- [ ] Enable HTTPS
- [ ] Setup CI/CD pipeline
- [ ] Backup database configuration
- [ ] Monitor error logs
- [ ] Setup monitoring/alerts

---

## Support & Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Find process on port 5000
netstat -ano | findstr :5000
# Kill process
taskkill /PID <PID> /F
```

#### MongoDB Connection Failed
- Verify connection string
- Check IP whitelist in MongoDB Atlas
- Verify credentials
- Test connection with MongoDB Compass

#### CORS Errors
- Update CORS origin in server.js
- Ensure frontend URL matches
- Check cookie settings

#### JWT Token Issues
- Verify JWT_SECRET consistency
- Check token expiration
- Clear localStorage and re-login

---

## Contributing Guidelines

1. Create feature branch from main
2. Follow existing code style
3. Add comments for complex logic
4. Test before committing
5. Write meaningful commit messages
6. Submit pull request

---

## License

MIT License - Free to use and modify

---

## Contact & Support

For issues and questions:
1. Check documentation
2. Review existing issues
3. Create detailed bug report
4. Include error logs and steps to reproduce

---

**Last Updated**: April 13, 2026  
**Version**: 1.0.0  
**Documentation Status**: Complete
