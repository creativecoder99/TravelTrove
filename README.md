# Traveltrove - Travel Planning & Exploration Platform

A professional-grade full-stack web application built with the MERN stack for travel planning, destination exploration, and community building.

## 🌟 Features

### Core Functionality
- **Destination Guides**: Browse 15+ curated destination guides with detailed information
- **Trip Itineraries**: Create, customize, and share personalized trip itineraries
- **User Reviews & Ratings**: Leave reviews and ratings for destinations and itineraries
- **Favorites System**: Save and manage favorite destinations and trips
- **Travel Groups**: Create and join travel communities, share plans with other travelers
- **Admin Dashboard**: Manage destinations, itineraries, and user content

### User Stories Implemented
1. ✅ Search and browse destination guides
2. ✅ View detailed destination information with reviews
3. ✅ Create customized trip itineraries with date validation
4. ✅ Save favorite destinations and itineraries (authenticated users)
5. ✅ Leave reviews and ratings with filtering options
6. ✅ Create and join travel groups with messaging
7. ✅ Admin panel for content management

### Technical Features
- JWT-based authentication and authorization
- Role-based access control (User/Admin)
- Form validations (client & server-side)
- Date validation (no past dates for trip planning)
- Error handling with user-friendly messages
- Responsive design for all screen sizes
- Dark/Light theme toggle
- Web accessibility (WCAG compliant)
- RESTful API architecture

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

### Frontend
- **React 18** - UI library
- **React Router v6** - Routing
- **Axios** - HTTP client
- **Material-UI** - Component library
- **Context API** - State management
- **Vite** - Build tool

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (v5 or higher)
- npm or yarn

## 🚀 Installation & Setup

### 1. Clone the repository
\`\`\`bash
cd capstone-project
\`\`\`

### 2. Backend Setup
\`\`\`bash
cd server
npm install

# Create .env file
copy .env.example .env

# Edit .env with your configuration:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/traveltrove
# JWT_SECRET=your_secret_key_here
# JWT_EXPIRE=7d
# NODE_ENV=development
\`\`\`

### 3. Seed the Database (15+ Destinations)
\`\`\`bash
npm run seed
\`\`\`

This will create:
- 15+ destination guides
- 3 sample trip itineraries
- 1 admin user (email: admin@traveltrove.com, password: admin123)

### 4. Start Backend Server
\`\`\`bash
npm run dev
# Server runs on http://localhost:5000
\`\`\`

### 5. Frontend Setup
\`\`\`bash
cd ../client
npm install
\`\`\`

### 6. Start Frontend Development Server
\`\`\`bash
npm run dev
# Client runs on http://localhost:3000
\`\`\`

## 👤 Default Admin Credentials

After seeding the database:
- **Email**: admin@traveltrove.com
- **Password**: admin123

## 📚 API Documentation

### Base URL
\`\`\`
http://localhost:5000/api/v1
\`\`\`

### Authentication
Include JWT token in request headers:
\`\`\`
Authorization: Bearer <your_token>
\`\`\`

### Endpoints

#### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/profile` - Get user profile (Protected)
- `PUT /auth/profile` - Update user profile (Protected)

#### Destination Guides
- `GET /destination-guides` - Get all destinations
- `GET /destination-guides/search?query=<term>` - Search destinations
- `GET /destination-guides/:id` - Get single destination
- `POST /destination-guides` - Create destination (Admin)
- `PUT /destination-guides/:id` - Update destination (Admin)
- `DELETE /destination-guides/:id` - Delete destination (Admin)

#### Trip Itineraries
- `GET /trip-itineraries` - Get all itineraries
- `GET /trip-itineraries/:id` - Get single itinerary
- `POST /trip-itineraries` - Create itinerary
- `PUT /trip-itineraries/:id` - Update itinerary (Owner/Admin)
- `DELETE /trip-itineraries/:id` - Delete itinerary (Owner/Admin)
- `GET /trip-itineraries/my/itineraries` - Get user's itineraries (Protected)

#### Reviews
- `POST /reviews` - Create review (Protected)
- `GET /reviews/:itemType/:itemId` - Get reviews for item
- `PUT /reviews/:id` - Update review (Owner)
- `DELETE /reviews/:id` - Delete review (Owner/Admin)

#### Favorites
- `GET /favorites` - Get user favorites (Protected)
- `POST /favorites` - Add to favorites (Protected)
- `DELETE /favorites/:id` - Remove from favorites (Protected)

#### Travel Groups
- `GET /travel-groups` - Get all public groups
- `GET /travel-groups/:id` - Get single group (Protected)
- `POST /travel-groups` - Create group (Protected)
- `DELETE /travel-groups/:id` - Delete group (Creator/Admin)
- `POST /travel-groups/:id/join` - Join group (Protected)
- `POST /travel-groups/:id/leave` - Leave group (Protected)
- `POST /travel-groups/:id/messages` - Post message (Protected)
- `GET /travel-groups/my/groups` - Get user's groups (Protected)

## ✨ Key Features Implementation

### Validations
- ✅ Email format validation
- ✅ Password strength (min 6 characters)
- ✅ Start date cannot be in the past
- ✅ End date must be after start date
- ✅ Required field validations
- ✅ Duplicate review prevention

### Error Handling
- Appropriate error messages for all scenarios
- 404 for not found resources
- 401 for unauthorized access
- 403 for forbidden actions
- 400 for validation errors
- 500 for server errors

### User Experience
- Uniform color theme (Blue & Amber palette)
- Dark/Light mode toggle
- Responsive design for mobile/tablet/desktop
- Loading states for async operations
- Success/Error message notifications
- Accessible form controls with ARIA labels
- Keyboard navigation support

### Registration Flow
✅ **After registration, user is redirected to login page** (as per requirements)

## 🎨 Design Features

- Material Design components
- Smooth transitions and animations
- Card-based layouts
- Gradient hero sections
- Image optimization
- Custom scrollbar styling
- Focus indicators for accessibility

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Protected routes on frontend and backend
- Role-based authorization
- Input sanitization
- CORS enabled

## 🧪 Testing Accounts

Create test accounts or use:
- Admin: admin@traveltrove.com / admin123
- Register new users at /register

## 📂 Project Structure

\`\`\`
capstone-project/
├── client/                 # Frontend React app
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── context/   # React Context
│   │   │   ├── layout/    # Layout components
│   │   │   ├── pages/     # Page components
│   │   │   └── services/  # API services
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
└── server/                 # Backend Node.js app
    ├── config/            # Database config
    ├── controllers/       # Route controllers
    ├── middleware/        # Auth & error handling
    ├── models/           # Mongoose models
    ├── routes/           # API routes
    ├── utils/            # Helper functions
    ├── seed.js           # Database seeder
    ├── server.js         # Entry point
    └── package.json
\`\`\`

## 🚀 Deployment

### Backend
1. Set environment variables
2. Deploy to Heroku, Railway, or Render
3. Configure MongoDB Atlas

### Frontend
1. Update API base URL
2. Build: `npm run build`
3. Deploy to Vercel, Netlify, or AWS S3

## 📝 Git Workflow

\`\`\`bash
git add .
git commit -m "Descriptive commit message"
git push origin main
\`\`\`

**Note**: Make at least one commit per day per team member as per requirements.

## 🤝 Contributing

1. Create feature branch
2. Make changes with proper validations
3. Test thoroughly
4. Submit pull request

## 📄 License

This project is for educational purposes.

## 👨‍💻 Developer Notes

- All user stories from requirements have been implemented
- 15+ destinations seeded in database
- Registration redirects to login page
- Date validations prevent past dates
- Error messages are user-friendly and grammatically correct
- Uniform color theme throughout
- Material Design components used
- Web accessibility standards followed

## 🆘 Support

For issues or questions:
1. Check API responses in browser console
2. Verify MongoDB is running
3. Check .env configuration
4. Review server logs
5. Test with Postman for API issues

---

**Built with ❤️ using MERN Stack**
