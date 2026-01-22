# Empower Illiterate - Complete MERN Platform

## Project Overview
**Empower Illiterate** is a comprehensive MERN stack platform designed to provide accessible, adaptive, and gamified digital literacy education to illiterate and semi-literate individuals. The platform features voice-enabled learning, multilingual support, quiz assessments, and a badge system to motivate learners.

## ✨ Key Features

### For Learners
- **🎙️ Voice-Enabled Learning**: Text-to-speech for all content, perfect for users with low literacy
- **📚 Interactive Modules**: Audio lessons, interactive content, and quizzes
- **🏆 Badge System**: Earn badges based on quiz performance and module completion
- **📊 Progress Tracking**: Visual progress bars and completion tracking
- **🌍 Multilingual Support**: Content available in multiple languages
- **🎯 Gamified Experience**: Engaging quizzes with instant feedback

### For Mentors/Admins
- **➕ Module Creation**: Full interface to create custom learning modules
- **📝 Quiz Builder**: Add multiple-choice questions with correct answers
- **👥 User Management**: Admin and volunteer roles with appropriate permissions
- **📈 Analytics Ready**: Track learner progress and performance

## 🏅 Badge System

Learners can earn the following badges:

| Badge | Requirement |
|-------|-------------|
| 🏆 **Perfect Score** | Score 100% on a quiz module |
| 👑 **Quiz Master** | Score 90% or higher on a quiz |
| ⚡ **Fast Learner** | Score 80% or higher on a quiz |
| ⭐ **First Steps** | Complete your first module |
| 🎯 **Module Champion** | Complete 5 or more modules |

## 🛠️ Tech Stack

### Frontend
- **React** (Vite) - Fast, modern UI framework
- **React Router** - Client-side routing
- **Vanilla CSS** - Custom glassmorphism design system
- **Lucide Icons** - Beautiful, consistent icons
- **Web Speech API** - Native text-to-speech

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcrypt** - Password hashing

## 📁 Project Structure

```
major project 1/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components (Navbar)
│   │   ├── context/       # AuthContext for global state
│   │   ├── pages/         # Page components
│   │   │   ├── LandingPage.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ModulePlayer.jsx
│   │   │   ├── CreateModule.jsx
│   │   │   ├── Badges.jsx
│   │   │   ├── About.jsx
│   │   │   └── Community.jsx
│   │   ├── index.css      # Global styles & design system
│   │   └── App.jsx        # Main app component
│   └── package.json
│
└── server/                # Node.js backend
    ├── config/
    │   └── db.js          # MongoDB connection
    ├── controllers/       # Business logic
    │   ├── authController.js
    │   ├── moduleController.js
    │   └── communityController.js
    ├── middleware/
    │   └── authMiddleware.js  # JWT verification
    ├── models/            # Mongoose schemas
    │   ├── User.js
    │   ├── Module.js
    │   └── CommunityPost.js
    ├── routes/            # API routes
    │   ├── authRoutes.js
    │   ├── moduleRoutes.js
    │   └── communityRoutes.js
    ├── seeder.js          # Database seeding script
    ├── check_data.js      # Data verification script
    ├── .env               # Environment variables
    ├── index.js           # Server entry point
    └── package.json
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v20.14.0 or higher)
- **MongoDB** (local or MongoDB Atlas)
- **npm** or **yarn**

### 1. Clone the Repository
```bash
cd "c:\Users\Uday Ganna\Desktop\major project 1"
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:
```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_here
```

Seed the database with sample modules:
```bash
node seeder.js
```

Start the backend server:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

### 3. Setup Frontend

Open a new terminal:
```bash
cd client
npm install
```

Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 📖 Usage Guide

### For Learners

1. **Register**: Create an account at `/register`
   - Choose your name, email, password, and native language
   
2. **Browse Modules**: View available learning modules on the Dashboard
   - Modules are filtered by your language preference
   
3. **Take Lessons**: Click "Start Module" to begin
   - Listen to audio lessons with the play button
   - Answer quiz questions to test your knowledge
   - Navigate with Previous/Next buttons
   
4. **Earn Badges**: Complete modules and score well on quizzes
   - View your badges at `/badges`
   - Track your progress on the Dashboard

### For Mentors/Admins

1. **Register as Volunteer**: Create an account with role "volunteer" or "admin"

2. **Create Modules**: Click "Create Module" on the Dashboard
   - Add module title, description, level, and language
   - Add lessons (audio, interactive, or quiz)
   - For quizzes: add options and specify the correct answer
   
3. **Manage Content**: Edit or delete modules as needed

## 🎨 Design System

The platform uses a custom **Glassmorphism** design with:
- **Dark theme** with gradient backgrounds
- **Glass panels** with backdrop blur
- **Vibrant accent colors** (Indigo, Pink, Teal)
- **Smooth animations** and transitions
- **Modern typography** (Outfit font family)

## 🔐 User Roles

| Role | Permissions |
|------|-------------|
| **Learner** | Take modules, earn badges, view progress |
| **Volunteer** | All learner permissions + create modules |
| **Admin** | All permissions + user management |

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `GET /api/auth/badges` - Get user badges (protected)

### Modules
- `GET /api/modules` - Get all modules (with language filter)
- `GET /api/modules/:id` - Get module by ID
- `POST /api/modules` - Create module (admin/volunteer only)
- `POST /api/modules/:id/progress` - Update progress (protected)

### Community
- `GET /api/community` - Get community posts
- `POST /api/community` - Create post (protected)

## 🧪 Testing the Platform

1. **Register a learner account**
2. **Complete the "Practice Quiz" module**
3. **Check your badges** at `/badges`
4. **Register as a volunteer** (use role: "volunteer" in DB)
5. **Create a custom module** at `/modules/create`

## 🎯 Future Enhancements

- [ ] Speech recognition for voice input
- [ ] Real-time translation API integration
- [ ] Video lesson support
- [ ] Mobile app (React Native)
- [ ] Offline mode with PWA
- [ ] Advanced analytics dashboard
- [ ] Peer-to-peer learning features
- [ ] Certificate generation

## 🤝 Contributing

This is an educational project. Contributions are welcome!

## 📄 License

This project is created for educational purposes.

## 👥 Team

Developed as a major project for digital literacy education.

---

**Made with ❤️ for empowering learners worldwide**
