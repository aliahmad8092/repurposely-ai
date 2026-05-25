<<<<<<< HEAD
# Repurposely AI

**Create once. Be everywhere.**

A production-ready AI SaaS application that transforms long-form content into platform-optimized formats using AI. Built with Next.js, TypeScript, Firebase, and OpenAI.

## 🚀 Features

- **Real Authentication**: Secure user authentication with Firebase Auth
- **AI-Powered Content Generation**: Transform content using OpenAI GPT-4
- **Multiple Platforms**: Support for Instagram, LinkedIn, Twitter/X, Email, and Blog
- **Content History**: Full generation history stored in Firestore
- **Premium UI/UX**: Modern, professional interface with smooth animations
- **Production Ready**: Defensive programming, error handling, and security best practices

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Firebase Auth
- **Database**: Cloud Firestore
- **AI**: OpenAI API (GPT-4 Mini)
- **Animations**: Framer Motion

## 📦 Prerequisites

- Node.js 18+ and npm
- Firebase account ([console.firebase.google.com](https://console.firebase.google.com))
- OpenAI API account ([platform.openai.com](https://platform.openai.com))

## 🔧 Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project or select existing one
3. Enable **Authentication**:
   - Go to Authentication > Sign-in method
   - Enable "Email/Password" provider
4. Enable **Cloud Firestore**:
   - Go to Firestore Database
   - Click "Create database"
   - Start in **test mode** (production mode for production)
   - Choose a location
5. Get your Firebase config:
   - Go to Project Settings > General
   - Scroll to "Your apps"
   - Click "Web" icon to add a web app
   - Copy the configuration values

### 3. OpenAI API Setup

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in or create an account
3. Click "Create new secret key"
4. Name it (e.g., "Repurposely AI")
5. Copy the API key immediately (won't be shown again)

### 4. Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your credentials:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# OpenAI API Key
OPENAI_API_KEY=sk-proj-your_openai_api_key_here
```

### 5. Firestore Security Rules (IMPORTANT)

In Firebase Console > Firestore Database > Rules, update to:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Generations collection - users can only access their own data
    match /generations/{document} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

## 🚀 Running the Application

### Development Mode

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

## 📱 Usage

1. **Sign Up**: Create an account at `/auth/register`
2. **Login**: Sign in at `/auth/login`
3. **Generate Content**:
   - Paste your long-form content (min. 50 characters)
   - Select target platforms
   - Click "Generate Content"
4. **View Results**: Copy or download generated content
5. **Access History**: View all past generations below

## 🔐 Security Best Practices

- All API keys are in environment variables
- Firebase security rules restrict data access per user
- OpenAI API calls run server-side only
- Client-side authentication state management
- Protected routes with automatic redirects

## 🏗️ Project Structure

```
repurposely-ai/
├── app/
│   ├── api/
│   │   └── generate/          # AI generation API route
│   ├── auth/
│   │   ├── login/             # Login page
│   │   └── register/          # Registration page
│   ├── dashboard/             # Protected dashboard
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Landing page
│   └── globals.css            # Global styles
├── components/                # React components
│   ├── ContentInput.tsx
│   ├── PlatformSelector.tsx
│   ├── GeneratedContent.tsx
│   ├── GenerationHistory.tsx
│   └── DashboardNav.tsx
├── contexts/
│   └── AuthContext.tsx        # Authentication context
├── hooks/
│   └── useProtectedRoute.ts   # Protected route hook
├── lib/
│   ├── firebase/
│   │   ├── config.ts          # Firebase initialization
│   │   ├── auth.ts            # Auth functions
│   │   └── firestore.ts       # Firestore functions
│   ├── ai/
│   │   └── openai.ts          # OpenAI integration
│   └── types/
│       └── index.ts           # TypeScript types
├── .env.local.example         # Environment variables template
├── next.config.ts             # Next.js configuration
├── tailwind.config.ts         # Tailwind configuration
└── tsconfig.json              # TypeScript configuration
```

## 🎨 Design Philosophy

- **Premium Quality**: Canva/Linear/Stripe level polish
- **Calm & Modern**: Indigo/purple with blue accents
- **Performance**: Fast loading, smooth animations
- **Clarity**: Clear hierarchy, logical flow
- **Trust**: Professional polish worth paying for

## 🐛 Troubleshooting

### Firebase Errors

- Verify all environment variables are set correctly
- Ensure Firebase services (Auth, Firestore) are enabled
- Check Firestore security rules are published

### OpenAI Errors

- Verify API key is valid and has credits
- Check you're using the correct key format (starts with `sk-`)
- Ensure API key has proper permissions

### Build Errors

- Delete `node_modules` and `.next` folders
- Run `npm install` again
- Check Node.js version (18+ required)

## 📄 License

ISC

## 🤝 Support

For issues, questions, or contributions, please check the documentation or contact support.

---

Built with ❤️ for creators and digital agencies who deserve better tools.
=======
# repurposely-ai
AI SaaS for converting content into platform-ready posts
>>>>>>> 3104a464266684806424b78e83731f96381924f3
