# Property Listing Manager - Full Stack Application

A modern, full-stack property listing platform built with React, Node.js, Express, and MongoDB. This application allows users to browse properties, list their own properties for sale, place bids, and manage their portfolio with an intuitive interface.

## 🎯 Features

### Core Functionality
- **User Authentication**: Email and phone-based login/registration system
- **Property Management**: Create, read, update, and delete property listings
- **Image Management**: Upload and manage multiple property images
- **Bidding System**: Place and manage bids on properties
- **Search & Filters**: Advanced search with location, price range, property type filters
- **Google Maps Integration**: View property locations on interactive maps
- **Seller Contact Info**: Display seller details on property listings
- **Dark Mode**: Built-in dark/light theme toggle
- **Responsive Design**: Mobile-friendly UI built with Tailwind CSS
- **Admin Panel**: Administrative dashboard for system management
- **User Dashboard**: Personalized user dashboard with property statistics

### Advanced Features
- JWT-based authentication system
- Role-based access control (flexible roles allowing buyers to also sell)
- Passport.js integration with Google OAuth support
- Property status management (available, sold, pending)
- Amenities tagging system
- Property type categorization (house, apartment, villa, etc.)
- Pagination for property listings
- Real-time notifications with React Toastify

## 🛠️ Technology Stack

### Frontend
- **React 19**: UI framework with Vite build tool
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **Axios**: HTTP client for API communication
- **React Dropzone**: File upload handling
- **Google Maps API**: Location services
- **Lucide React**: Icon library
- **React Toastify**: Toast notifications
- **jwt-decode**: JWT token decoding

### Backend
- **Node.js**: Runtime environment
- **Express**: Web framework
- **MongoDB**: NoSQL database (MongoDB Atlas)
- **Mongoose**: ODM for MongoDB
- **JWT**: Authentication tokens
- **Passport.js**: Authentication middleware
- **Multer**: File upload middleware
- **bcryptjs**: Password hashing
- **CORS**: Cross-Origin Resource Sharing
- **dotenv**: Environment variable management
- **Nodemailer**: Email functionality

## 📋 Prerequisites

Before running this project, ensure you have:
- **Node.js** (v24.11.1 or higher)
- **npm** (v10 or higher)
- **MongoDB Atlas Account** (or local MongoDB installation)
- **Google Maps API Key** (for map functionality)

## 🚀 Installation

### 1. Clone or Extract Project
```bash
cd property-SAM
```

### 2. Backend Setup
```bash
cd property/server
npm install
```

Create a `.env` file in the server directory:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/property-db
JWT_SECRET=your_jwt_secret_key
PORT=5000
SESSION_SECRET=your_session_secret
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
GOOGLE_CLIENT_ID=your_google_oauth_client_id
GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret
SMTP_EMAIL=your_email@gmail.com
SMTP_PASSWORD=your_app_password
```

### 3. Frontend Setup
```bash
cd client
npm install
```

Create a `.env` file in the client directory:
```env
VITE_API_URL=http://localhost:5000
```

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token generation
- `PORT`: Server port (default: 5000)
- `SESSION_SECRET`: Express session secret
- `GOOGLE_MAPS_API_KEY`: API key for Google Maps
- `GOOGLE_CLIENT_ID`: Google OAuth client ID
- `GOOGLE_CLIENT_SECRET`: Google OAuth client secret
- `SMTP_EMAIL`: Email for notifications
- `SMTP_PASSWORD`: Email app password

**Frontend (.env)**
- `VITE_API_URL`: Backend API base URL

## 📦 Running the Application

### Development Mode

**Terminal 1 - Start Backend Server**
```bash
cd property/server
npm start
# Server will run on http://localhost:5000
```

**Terminal 2 - Start Frontend Dev Server**
```bash
cd property/server/client
npm run dev
# Frontend will run on it refuses to connect
```

### Production Build

**Build Frontend**
```bash
cd property/server/client
npm run build
# Creates optimized build in dist/ folder
```

**Start Backend for Production**
```bash
cd property/server
npm start
```

## 🗂️ Project Structure

```
property/
├── server/
│   ├── config/
│   │   ├── database.js          # MongoDB connection
│   │   └── passport.js          # Passport authentication config
│   ├── controllers/
│   │   ├── authController.js    # Auth logic (login, register)
│   │   ├── propertyController.js # Property CRUD operations
│   │   ├── bidController.js     # Bidding logic
│   │   └── userController.js    # User management
│   ├── middleware/
│   │   └── auth.js              # JWT authentication middleware
│   ├── models/
│   │   ├── User.js              # User schema
│   │   ├── Property.js          # Property schema
│   │   └── Bid.js               # Bid schema
│   ├── routes/
│   │   ├── auth.js              # Auth routes
│   │   ├── properties.js        # Property routes
│   │   ├── bids.js              # Bid routes
│   │   └── users.js             # User routes
│   ├── uploads/                 # Property images storage
│   ├── server.js                # Main server file
│   ├── package.json
│   └── .env                     # Environment variables
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.tsx       # Navigation bar
│   │   │   └── ProtectedRoute.tsx # Route protection
│   │   ├── context/
│   │   │   ├── AuthContext.tsx  # Auth state management
│   │   │   └── ThemeContext.tsx # Theme state management
│   │   ├── pages/
│   │   │   ├── Home.tsx         # Homepage
│   │   │   ├── Login.tsx        # Login page
│   │   │   ├── Register.tsx     # Registration page
│   │   │   ├── Dashboard.tsx    # User dashboard
│   │   │   ├── PropertyDetails.tsx # Property detail view
│   │   │   ├── AddProperty.tsx  # Add property form
│   │   │   ├── EditProperty.tsx # Edit property form
│   │   │   └── AdminPanel.tsx   # Admin dashboard
│   │   ├── assets/              # Images and static files
│   │   ├── App.tsx              # Main App component
│   │   ├── main.tsx             # Entry point
│   │   ├── index.css            # Global styles
│   │   └── App.css
│   ├── public/                  # Static assets
│   ├── dist/                    # Production build
│   ├── package.json
│   ├── vite.config.ts           # Vite configuration
│   ├── tailwind.config.js       # Tailwind CSS config
│   ├── tsconfig.json            # TypeScript config
│   └── .env                     # Environment variables
│
└── README.md
```

## 🔌 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---|
| POST | `/register` | Register new user | No |
| POST | `/login` | User login | No |
| POST | `/login-phone` | Login via phone | No |
| GET | `/logout` | User logout | Yes |
| POST | `/google` | Google OAuth callback | No |
| GET | `/me` | Get current user | Yes |

### Property Routes (`/api/properties`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---|
| GET | `/` | Get all properties with filters | No |
| GET | `/:id` | Get property details | No |
| POST | `/` | Create new property | Yes |
| PUT | `/:id` | Update property | Yes* |
| DELETE | `/:id` | Delete property | Yes* |
| GET | `/my-properties` | Get user's properties | Yes |

*Only property owner or admin can update/delete

### Bid Routes (`/api/bids`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---|
| POST | `/` | Place bid on property | Yes |
| GET | `/property/:id` | Get bids for property | Yes |
| PUT | `/:id` | Update bid | Yes* |
| DELETE | `/:id` | Delete bid | Yes* |

### User Routes (`/api/users`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---|
| GET | `/` | Get all users | Yes (Admin) |
| GET | `/:id` | Get user by ID | No |
| PUT | `/:id` | Update user profile | Yes* |

## 🗄️ Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  phone: String (unique),
  password: String,
  role: String (enum: ['user', 'admin']),
  createdAt: Date,
  updatedAt: Date
}
```

### Property Model
```javascript
{
  title: String,
  description: String,
  price: Number,
  location: String,
  latitude: Number,
  longitude: Number,
  type: String (enum: ['house', 'apartment', 'villa', 'land']),
  status: String (enum: ['available', 'sold', 'pending']),
  bedrooms: Number,
  bathrooms: Number,
  area: Number,
  yearBuilt: Number,
  amenities: [String],
  images: [String],
  createdBy: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

### Bid Model
```javascript
{
  amount: Number,
  propertyId: ObjectId (ref: Property),
  bidderId: ObjectId (ref: User),
  status: String (enum: ['pending', 'accepted', 'rejected']),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Authentication Flow

1. **Registration**: User creates account with email/phone and password
2. **Login**: User logs in with email/phone and password
3. **JWT Token**: Server issues JWT token upon successful login
4. **Protected Routes**: Frontend stores token in localStorage
5. **API Requests**: Token sent in Authorization header
6. **Token Validation**: Backend validates token on each request

### Login Methods
- **Email**: Traditional email/password login
- **Phone**: OTP or phone-based authentication
- **Google OAuth**: (Setup required with credentials)

## 👥 User Roles

### Regular User
- Browse all properties
- Add their own properties for sale
- Edit/delete their properties
- Place bids on properties
- View seller contact information
- Access personal dashboard

### Admin User
- All regular user permissions
- Access admin panel
- Manage all properties
- View all users
- Manage bids
- System monitoring

## 🖼️ Image Management

### Upload
- Supported formats: JPG, PNG, GIF, WebP, AVIF
- Multiple images per property
- Images stored in `uploads/` directory
- File size limits applied via Multer

### Display
- Images accessible via `/uploads/` route
- Fallback to default image if not available
- Responsive image gallery in property details

## 🔍 Search & Filter Features

- **Search**: Title and description full-text search
- **Location**: Filter by property location
- **Price Range**: Filter by minimum and maximum price
- **Property Type**: Filter by house, apartment, villa, land
- **Pagination**: 10 properties per page (configurable)
- **Sorting**: By creation date (newest first)

## 🎨 UI/UX Features

### Dark Mode
- Toggle dark/light theme
- Persistent theme preference
- Smooth transitions

### Responsive Design
- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Touch-friendly interface

### Notifications
- Success messages for actions
- Error alerts for failures
- Toast notifications

## 🚢 Deployment

### Frontend Deployment (Vercel/Netlify)
```bash
cd property/server/client
npm run build
# Deploy the dist/ folder to Vercel or Netlify
```

### Backend Deployment (Render/Heroku)
```bash
# Update .env with production database URL
# Push to GitHub and connect to Render/Heroku
# Set environment variables in platform dashboard
```

### Environment Variables for Production
- Change `MONGODB_URI` to production database
- Set `JWT_SECRET` to strong random string
- Update CORS origin to production domain
- Set `NODE_ENV=production`

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Verify connection string in `.env`
- Check MongoDB Atlas whitelist IP address
- Ensure network access is enabled

### Port Already in Use
```bash
# Kill process on port 5000 (backend)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Kill process on port 5173 (frontend)
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### CORS Errors
- Update CORS origin in `server.js` to match frontend URL
- Ensure credentials are set correctly

### Authentication Issues
- Clear localStorage and cookies
- Verify JWT_SECRET is consistent
- Check token expiration time

## 📝 API Usage Examples

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get All Properties
```bash
curl http://localhost:5000/api/properties
```

### Create Property
```bash
curl -X POST http://localhost:5000/api/properties \
  -H "Authorization: Bearer <token>" \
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

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 📞 Support

For issues and questions:
1. Check existing issues on GitHub
2. Create a new issue with detailed description
3. Include steps to reproduce the problem
4. Attach error screenshots/logs

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Tailwind CSS](https://tailwindcss.com)
- [JWT Introduction](https://jwt.io/introduction)

## 📊 Project Statistics

- **Total Files**: 30+
- **Frontend Components**: 8 pages + 2 components
- **Backend Routes**: 4 route files
- **Database Models**: 3 schemas
- **API Endpoints**: 15+
- **Lines of Code**: 3000+

## 🎯 Future Enhancements

- [ ] Property reviews and ratings
- [ ] Advanced analytics dashboard
- [ ] Email notifications for bids
- [ ] Property viewing appointments
- [ ] Payment integration
- [ ] Social sharing features
- [ ] Favorites/Wishlist
- [ ] Property comparison tool
- [ ] AI-based price estimation
- [ ] Mobile app (React Native)

## ✅ Completed Features Checklist

- ✅ User authentication (email/phone)
- ✅ Property CRUD operations
- ✅ Image upload and management
- ✅ Search and filters
- ✅ Google Maps integration
- ✅ Bidding system
- ✅ Admin panel
- ✅ Dark mode
- ✅ Seller contact display
- ✅ Flexible user roles
- ✅ Responsive design
- ✅ JWT authentication
- ✅ Error handling
- ✅ Pagination
- ✅ Real-time notifications

---

**Last Updated**: April 13, 2026  
**Version**: 1.0.0  
**Status**: Production Ready
