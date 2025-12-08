# BrainWave SMS 🧠📱

An interactive SMS-based quiz application with gamification features, built with React, TypeScript, and Firebase.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?logo=vite)
![Firebase](https://img.shields.io/badge/Firebase-12.6-FFCA28?logo=firebase)

## 🌟 Features

- **Quiz System**: AI-powered question generation using Google Gemini API
- **Phone OTP Authentication**: Secure login via Firebase phone authentication
- **Gamification**: Points system with levels and rewards
- **Rewards Marketplace**: Redeem points for:
  - 📚 Course discounts (10 Minute School, Coursera, Udemy, etc.)
  - 📖 Book promo codes (Rokomari, Amazon, etc.)
  - 🤖 AI service subscriptions (ChatGPT, Claude, Gemini, Copilot, etc.)
- **Admin Dashboard**: Analytics, user management, and quiz oversight
- **User Dashboard**: Track progress, view statistics, and manage rewards
- **Responsive Design**: Clean, minimalistic white theme with Tailwind CSS

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- Firebase project with Phone Authentication enabled
- Google Gemini API key

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/CrypticFate/BrainWave-SMS.git
cd BrainWave-SMS
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Google Gemini AI API Key
VITE_GEMINI_API_KEY=your_gemini_api_key_here

# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 4. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use an existing one
3. Enable **Phone Authentication**:
   - Navigate to Authentication → Sign-in method
   - Enable Phone provider
4. Add your domain to authorized domains (for production)
5. Copy your Firebase config values to the `.env` file

### 5. Get Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/)
2. Create an API key
3. Add it to your `.env` file as `VITE_GEMINI_API_KEY`

## 🏃 Running the Application

### Development Mode

```bash
npm run dev
```

The app will be available at `http://localhost:3000` (or the next available port).

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
BrainWave-SMS/
├── components/
│   ├── AIServicesRewardsPage.tsx   # AI subscriptions rewards
│   ├── BooksRewardsPage.tsx        # Book promo codes rewards
│   ├── CoursesRewardsPage.tsx      # Course discounts rewards
│   ├── Dashboard.tsx               # Admin dashboard
│   ├── LandingPage.tsx             # Home/landing page
│   ├── LoginPage.tsx               # Phone OTP authentication
│   ├── RewardsSelectionPage.tsx    # Rewards category selection
│   └── UserDashboard.tsx           # User profile & stats
├── services/
│   ├── applinkService.ts           # Deep linking service
│   ├── authService.ts              # Firebase authentication
│   └── firebaseConfig.ts           # Firebase initialization
├── logo/                           # Logo assets
├── App.tsx                         # Main app with routing
├── index.tsx                       # React entry point
├── types.ts                        # TypeScript type definitions
├── vite.config.ts                  # Vite configuration
└── .env                            # Environment variables (create this)
```

## 🔗 Routes

| Path | Description |
|------|-------------|
| `/` | Landing page |
| `/login` | Phone OTP login |
| `/dashboard` | User dashboard |
| `/admin` | Admin dashboard |
| `/rewards` | Rewards selection |
| `/rewards/courses` | Course rewards |
| `/rewards/books` | Book rewards |
| `/rewards/ai` | AI services rewards |

## 🛠️ Tech Stack

- **Frontend**: React 19.2, TypeScript
- **Build Tool**: Vite 6.x
- **Styling**: Tailwind CSS (via CDN)
- **Icons**: Lucide React
- **Charts**: Recharts
- **Authentication**: Firebase Phone Auth
- **AI**: Google Gemini API

## 🔒 Security Notes

- Never commit your `.env` file to version control
- The `.env` file is already in `.gitignore`
- Use environment variables for all sensitive keys
- Enable Firebase App Check for production


