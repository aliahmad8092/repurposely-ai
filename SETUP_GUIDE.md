# 🚀 Complete Setup Guide for Repurposely AI

This guide walks you through every step needed to get Repurposely AI running locally and in production.

## Table of Contents

1. [Firebase Setup](#firebase-setup)
2. [OpenAI API Setup](#openai-api-setup)
3. [Environment Configuration](#environment-configuration)
4. [Database Rules](#database-rules)
5. [First Run](#first-run)
6. [Testing the Application](#testing-the-application)
7. [Deployment](#deployment)

---

## 🔥 Firebase Setup

### Step 1: Create Firebase Project

1. Navigate to [Firebase Console](https://console.firebase.google.com)
2. Click **"Add project"**
3. Enter project name: `repurposely-ai` (or your choice)
4. Disable Google Analytics (optional, but recommended for simplicity)
5. Click **"Create project"**
6. Wait for project creation (30-60 seconds)

### Step 2: Enable Authentication

1. In Firebase Console, click **"Authentication"** in left sidebar
2. Click **"Get started"**
3. Go to **"Sign-in method"** tab
4. Click **"Email/Password"**
5. Toggle **"Enable"** switch
6. Click **"Save"**

### Step 3: Enable Cloud Firestore

1. In Firebase Console, click **"Firestore Database"** in left sidebar
2. Click **"Create database"**
3. Choose **"Start in test mode"** (we'll add security rules later)
4. Select a location (choose closest to your users)
5. Click **"Enable"**

### Step 4: Get Firebase Configuration

1. In Firebase Console, click ⚙️ **Settings** icon > **"Project settings"**
2. Scroll down to **"Your apps"** section
3. Click **Web icon** (`</>`) to add a web app
4. Enter app nickname: `Repurposely AI Web`
5. Skip Firebase Hosting
6. Click **"Register app"**
7. Copy the `firebaseConfig` object values:

```javascript
const firebaseConfig = {
  apiKey: "AIza...",              // Copy this
  authDomain: "xxx.firebaseapp.com", // Copy this
  projectId: "xxx",                  // Copy this
  storageBucket: "xxx.appspot.com",  // Copy this
  messagingSenderId: "123...",       // Copy this
  appId: "1:123..."                  // Copy this
};
```

**Save these values** - you'll need them for `.env.local`

---

## 🤖 OpenAI API Setup

### Step 1: Create OpenAI Account

1. Go to [OpenAI Platform](https://platform.openai.com)
2. Click **"Sign up"** or **"Log in"**
3. Complete account setup

### Step 2: Add Billing Information

**IMPORTANT**: OpenAI API requires a paid account with billing setup.

1. Go to [Billing Settings](https://platform.openai.com/account/billing)
2. Click **"Add payment method"**
3. Enter credit card information
4. Set spending limits (recommended: start with $10-20/month)

### Step 3: Create API Key

1. Go to [API Keys](https://platform.openai.com/api-keys)
2. Click **"Create new secret key"**
3. Name it: `Repurposely AI`
4. Copy the key **immediately** (format: `sk-proj-...`)
5. Store it securely - **it won't be shown again**

### Rate Limits & Pricing

- **Model Used**: `gpt-4o-mini` (cost-effective, fast)
- **Approximate Cost**: ~$0.01-0.03 per generation
- **Recommended Limit**: $20/month for testing

---

## ⚙️ Environment Configuration

### Step 1: Create Environment File

In your project root, copy the example file:

```bash
cp .env.local.example .env.local
```

### Step 2: Fill in Environment Variables

Open `.env.local` and replace all placeholder values:

```env
# Firebase Configuration (from Firebase Console > Project Settings)
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyC...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=repurposely-ai.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=repurposely-ai
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=repurposely-ai.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123

# OpenAI API Key (from OpenAI Platform > API Keys)
OPENAI_API_KEY=sk-proj-abc123xyz...
```

### Environment Variable Checklist

- [ ] All `NEXT_PUBLIC_FIREBASE_*` variables filled
- [ ] `OPENAI_API_KEY` filled (starts with `sk-proj-` or `sk-`)
- [ ] No quotes around values
- [ ] No trailing spaces
- [ ] File is named exactly `.env.local`

---

## 🔐 Database Rules

### Production-Ready Firestore Rules

1. Go to **Firebase Console** > **Firestore Database** > **Rules**
2. Replace the entire content with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Generations collection
    match /generations/{generationId} {
      // Users can only read their own generations
      allow read: if request.auth != null 
                  && request.auth.uid == resource.data.userId;
      
      // Users can only create generations with their own userId
      allow create: if request.auth != null 
                    && request.auth.uid == request.resource.data.userId
                    && request.resource.data.keys().hasAll(['userId', 'originalContent', 'platforms', 'generatedContent', 'createdAt'])
                    && request.resource.data.userId is string
                    && request.resource.data.originalContent is string
                    && request.resource.data.platforms is list
                    && request.resource.data.generatedContent is list;
      
      // No updates or deletes (append-only log)
      allow update, delete: if false;
    }
    
    // Deny all other access
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

3. Click **"Publish"**

### What These Rules Do

- ✅ Users can only read their own generations
- ✅ Users can only create generations with their own userId
- ✅ Validates required fields and types
- ❌ Prevents updates and deletes (data integrity)
- ❌ Denies access to any other collections

---

## 🏃 First Run

### Install Dependencies

```bash
npm install
```

If you encounter permission errors on Windows, try:

```bash
npm install --force
```

### Start Development Server

```bash
npm run dev
```

Expected output:

```
> repurposely-ai@1.0.0 dev
> next dev

   ▲ Next.js 15.x.x
   - Local:        http://localhost:3000
   - Ready in 2.3s
```

### Open Application

Navigate to [http://localhost:3000](http://localhost:3000)

---

## 🧪 Testing the Application

### 1. Test Landing Page

- [ ] Landing page loads
- [ ] Navigation works
- [ ] "Get Started" button goes to register
- [ ] "Sign In" button goes to login
- [ ] Page is responsive on mobile

### 2. Test Registration

1. Click **"Get Started"** or navigate to `/auth/register`
2. Enter email: `test@example.com`
3. Enter password: `password123` (min. 6 characters)
4. Confirm password: `password123`
5. Click **"Create Account"**

**Expected**: Redirects to `/dashboard`

### 3. Test Login/Logout

1. Click **"Sign Out"** in dashboard
2. Should redirect to home page
3. Click **"Sign In"**
4. Enter credentials from registration
5. Click **"Sign In"**

**Expected**: Redirects to `/dashboard`

### 4. Test Content Generation

1. In dashboard, paste this test content:

```
AI is revolutionizing content creation. Today's creators need to be present on multiple platforms to reach their audience effectively. However, manually adapting content for each platform is time-consuming and repetitive. This is where AI-powered repurposing tools come in.
```

2. Select 2-3 platforms (e.g., Instagram, LinkedIn, Twitter)
3. Click **"Generate Content"**
4. Wait 5-15 seconds

**Expected Results**:
- Loading spinner appears
- Content generates for each platform
- Each platform has unique, tailored content
- "Copy" and "Download" buttons work
- Generation appears in History section below

### 5. Test History

1. Generate multiple pieces of content
2. Scroll to **"Generation History"**
3. Click on a history item to expand it

**Expected**:
- All generations appear
- Newest first (chronological order)
- Original content visible
- All generated content preserved
- Can expand/collapse items

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click **"Import Project"**
4. Select your GitHub repository
5. Add environment variables:
   - Copy all variables from `.env.local`
   - Add them one by one in Vercel dashboard
6. Click **"Deploy"**

### Environment Variables for Production

```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
OPENAI_API_KEY=...
```

### Post-Deployment

1. Update Firebase Console:
   - Go to **Authentication** > **Settings** > **Authorized domains**
   - Add your Vercel domain (e.g., `yourapp.vercel.app`)
2. Test the deployed app thoroughly
3. Update Firestore rules to production mode if needed

---

## ❗ Common Issues & Solutions

### "Firebase: Error (auth/invalid-api-key)"

**Solution**: Check that `NEXT_PUBLIC_FIREBASE_API_KEY` is correct and has no quotes or spaces.

### "OpenAI API Error: 401 Unauthorized"

**Solution**: Verify your API key is correct and billing is set up at platform.openai.com/account/billing

### "Permission denied" in Firestore

**Solution**: Check Firestore rules are published and allow read/write for authenticated users.

### Content generation takes too long

**Solution**: Normal for first request. Subsequent requests should be faster. Check OpenAI API status.

### Build errors after installation

**Solution**: 
```bash
rm -rf node_modules .next
npm install
npm run dev
```

---

## 📊 Monitoring & Maintenance

### Firebase Monitoring

- **Auth Usage**: Firebase Console > Authentication > Usage
- **Database Usage**: Firebase Console > Firestore > Usage
- **Costs**: Firebase Console > Usage and billing

### OpenAI Monitoring

- **Usage**: [platform.openai.com/usage](https://platform.openai.com/usage)
- **Costs**: Check daily to avoid surprises
- **Rate Limits**: [platform.openai.com/account/limits](https://platform.openai.com/account/limits)

---

## ✅ Production Checklist

Before going live:

- [ ] All environment variables set correctly
- [ ] Firestore security rules published
- [ ] Firebase authorized domains updated
- [ ] OpenAI billing configured with spending limits
- [ ] Application tested end-to-end
- [ ] Error handling verified
- [ ] Mobile responsiveness checked
- [ ] Performance tested (Lighthouse score)
- [ ] SEO metadata configured

---

## 🎉 You're Ready!

Your production-ready AI SaaS is now live. Monitor usage, gather user feedback, and iterate based on real data.

**Questions?** Check the main README.md or Firebase/OpenAI documentation.
