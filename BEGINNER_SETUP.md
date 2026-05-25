# 🎓 Complete Beginner's Setup Guide

**No experience? No problem!** This guide assumes you know NOTHING and explains everything step-by-step.

---

## 📋 What You'll Need

- A computer with internet
- Google Chrome or any web browser
- 15-20 minutes of time
- A credit/debit card (for OpenAI - required but they won't charge unless you use it)

---

## 🎯 Overview: What We're Doing

We're going to:
1. Create a Firebase account (for user login and storing data)
2. Create an OpenAI account (for AI content generation)
3. Get special "keys" from both services
4. Put those keys into a file on your computer
5. Test that everything works

Think of API keys like passwords that let your app talk to Firebase and OpenAI.

---

# Part 1: Setting Up Firebase (10 minutes)

## Step 1: Create a Firebase Account

1. **Open your web browser** (Chrome, Firefox, Edge, etc.)

2. **Go to Firebase**:
   - Type this in your address bar: `https://console.firebase.google.com`
   - Press Enter

3. **Sign in with Google**:
   - Click "Sign in" or "Get started"
   - Use your Gmail account (or create one if you don't have it)
   - Follow the prompts to sign in

## Step 2: Create a New Project

1. **You should see a page with "Create a project" button**
   - Click **"Create a project"** or **"Add project"**

2. **Name your project**:
   - Type: `repurposely-ai` (or any name you like)
   - Click **"Continue"**

3. **Google Analytics** (optional):
   - Toggle OFF "Enable Google Analytics" (you don't need this)
   - Click **"Create project"**

4. **Wait 30-60 seconds** while Firebase creates your project
   - You'll see a loading screen
   - When done, click **"Continue"**

## Step 3: Enable Email/Password Authentication

1. **On the left sidebar**, click **"Authentication"**
   - If you don't see it, click the ☰ menu icon first

2. **Click "Get started"** button

3. **Click on "Sign-in method"** tab (at the top)

4. **Find "Email/Password"** in the list
   - Click on it

5. **Enable it**:
   - Toggle the switch to **Enable**
   - Click **"Save"**

✅ Done! Email/Password authentication is now enabled.

## Step 4: Create Firestore Database

1. **On the left sidebar**, click **"Firestore Database"**

2. **Click "Create database"** button

3. **Choose mode**:
   - Select **"Start in test mode"** (radio button)
   - Click **"Next"**

4. **Choose location**:
   - Select the location closest to you (or leave default)
   - Click **"Enable"**

5. **Wait 30-60 seconds** while it creates the database
   - You'll see "Creating Cloud Firestore"

✅ Done! Your database is ready.

## Step 5: Get Your Firebase Configuration (IMPORTANT!)

This is where you get the "keys" to put in your `.env.local` file.

1. **Click the ⚙️ gear icon** (Settings) in the left sidebar
   - Then click **"Project settings"**

2. **Scroll down** to "Your apps" section

3. **Click the Web icon** `</>`
   - It looks like this: `</>`

4. **Register your app**:
   - App nickname: Type `Repurposely AI Web`
   - **DON'T** check the Firebase Hosting box
   - Click **"Register app"**

5. **Copy your configuration**:
   - You'll see a code block that looks like this:

   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSyC...",
     authDomain: "repurposely-ai.firebaseapp.com",
     projectId: "repurposely-ai",
     storageBucket: "repurposely-ai.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:abc123"
   };
   ```

6. **KEEP THIS PAGE OPEN!** You'll need to copy these values soon.

---

# Part 2: Setting Up OpenAI (5 minutes)

## Step 1: Create OpenAI Account

1. **Open a new tab** in your browser

2. **Go to OpenAI**:
   - Type: `https://platform.openai.com`
   - Press Enter

3. **Sign up or Log in**:
   - Click **"Sign up"** if new, or **"Log in"** if you have an account
   - You can sign up with Google, Microsoft, or email
   - Follow the prompts

## Step 2: Add Billing Information (Required)

⚠️ **Important**: OpenAI requires a credit/debit card, but they won't charge you unless you use it beyond free credits.

1. **After logging in**, look for **"Billing"** in the left menu
   - Or go directly to: `https://platform.openai.com/account/billing`

2. **Click "Add payment method"**

3. **Enter your credit/debit card**:
   - Card number
   - Expiration date
   - CVC/CVV code
   - Billing address

4. **Set a spending limit** (HIGHLY RECOMMENDED):
   - Set **"Hard limit"** to $10 or $20 per month
   - This prevents surprise charges
   - Click **"Save"**

✅ Billing is set up!

## Step 3: Create API Key

1. **Click "API keys"** in the left menu
   - Or go to: `https://platform.openai.com/api-keys`

2. **Click "Create new secret key"** button
   - It's a green button at the top

3. **Name your key**:
   - Name: Type `Repurposely AI`
   - Permissions: Leave as "All" (default)
   - Click **"Create secret key"**

4. **COPY THE KEY IMMEDIATELY**:
   - You'll see a long string starting with `sk-proj-...`
   - Click the **copy icon** 📋
   - **IMPORTANT**: Save it somewhere safe (Notepad, Notes app)
   - **You can NEVER see this key again!**

5. Click **"Done"**

✅ Your OpenAI API key is ready!

---

# Part 3: Creating the .env.local File (5 minutes)

Now we put all those keys into a file your app can read.

## What is .env.local?

It's a simple text file that stores secret information (like passwords/keys) that your app needs. The `.local` part means it stays on YOUR computer only and never gets uploaded to the internet.

## Step-by-Step: Creating the File

### Option A: Using VS Code (Recommended)

1. **Open VS Code** (or your code editor)

2. **Open your project folder**:
   - Click "File" > "Open Folder"
   - Navigate to: `C:\Repurposely AI`
   - Click "Select Folder"

3. **Find .env.local.example** file in the left sidebar

4. **Right-click** on `.env.local.example`
   - Select **"Copy"**

5. **Right-click** in the empty space of the file explorer
   - Select **"Paste"**
   - You now have a file called `.env.local.example copy`

6. **Rename the copied file**:
   - Right-click the copy
   - Select **"Rename"**
   - Type exactly: `.env.local`
   - Press Enter

7. **Open `.env.local`** by double-clicking it

### Option B: Using Windows Command Prompt

1. **Open Command Prompt**:
   - Press `Windows key + R`
   - Type: `cmd`
   - Press Enter

2. **Navigate to your project**:
   ```bash
   cd "C:\Repurposely AI"
   ```

3. **Copy the example file**:
   ```bash
   copy .env.local.example .env.local
   ```

4. **Open the file**:
   ```bash
   notepad .env.local
   ```

### Option C: Manual Creation (Windows)

1. **Open Notepad**:
   - Press `Windows key`
   - Type "Notepad"
   - Press Enter

2. **Copy this template** and paste into Notepad:

   ```
   # Firebase Configuration
   NEXT_PUBLIC_FIREBASE_API_KEY=
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
   NEXT_PUBLIC_FIREBASE_APP_ID=

   # OpenAI API Key
   OPENAI_API_KEY=
   ```

3. **Save the file**:
   - Click "File" > "Save As"
   - Navigate to: `C:\Repurposely AI`
   - File name: Type exactly `.env.local` (with the dot at the start!)
   - Save as type: Select **"All Files (*.*)"**
   - Click **"Save"**

---

## Step 4: Fill in Your Keys

Now you'll fill in the blank spaces with the keys you copied earlier.

### A. Fill in Firebase Keys

1. **Go back to your Firebase tab** (the one you kept open)
   - If you closed it, go to Firebase Console > Project Settings > Your apps

2. **Look at the firebaseConfig code** you saw earlier

3. **In your `.env.local` file**, fill in each value **WITHOUT quotes**:

   **From Firebase:**
   ```javascript
   apiKey: "AIzaSyC_YOUR_KEY_HERE"
   ```
   
   **Put in .env.local as:**
   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyC_YOUR_KEY_HERE
   ```

4. **Do this for ALL 6 Firebase values**:

   | Firebase shows | Put in .env.local as |
   |----------------|---------------------|
   | `apiKey: "..."` | `NEXT_PUBLIC_FIREBASE_API_KEY=...` |
   | `authDomain: "..."` | `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...` |
   | `projectId: "..."` | `NEXT_PUBLIC_FIREBASE_PROJECT_ID=...` |
   | `storageBucket: "..."` | `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...` |
   | `messagingSenderId: "..."` | `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...` |
   | `appId: "..."` | `NEXT_PUBLIC_FIREBASE_APP_ID=...` |

### B. Fill in OpenAI Key

1. **Find the OpenAI key** you saved earlier
   - It starts with `sk-proj-...` or `sk-...`

2. **In `.env.local`**, paste it after the equals sign:
   ```
   OPENAI_API_KEY=sk-proj-YOUR_KEY_HERE
   ```

### ✅ COMPLETED EXAMPLE

Your `.env.local` should look like this (with YOUR actual values):

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyC3Xm9pLeExampleKey123456789
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=repurposely-ai.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=repurposely-ai
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=repurposely-ai.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=987654321
NEXT_PUBLIC_FIREBASE_APP_ID=1:987654321:web:abc123def456

# OpenAI API Key
OPENAI_API_KEY=sk-proj-1234567890abcdefghijklmnopqrstuvwxyz
```

### 🚨 IMPORTANT RULES

- ❌ **NO quotes** around the values
- ❌ **NO spaces** before or after the `=`
- ❌ **NO extra lines** between entries
- ✅ Use the **exact** values from Firebase and OpenAI
- ✅ File must be named exactly `.env.local`
- ✅ File must be in the `C:\Repurposely AI` folder (project root)

### Save the File

- Press `Ctrl + S` (VS Code/Notepad)
- Or click "File" > "Save"

---

# Part 4: Test Everything! (3 minutes)

## Step 1: Install Dependencies

1. **Open Command Prompt or Terminal**:
   - Press `Windows key + R`
   - Type: `cmd`
   - Press Enter

2. **Navigate to your project**:
   ```bash
   cd "C:\Repurposely AI"
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```
   
   - This will take 2-3 minutes
   - You'll see lots of text scrolling
   - Wait until it says "added XX packages"

## Step 2: Start the Application

1. **Still in Command Prompt**, type:
   ```bash
   npm run dev
   ```

2. **Wait 10-20 seconds**. You should see:
   ```
   ▲ Next.js 15.x.x
   - Local:        http://localhost:3000
   - Ready in 2.3s
   ```

3. **Open your web browser**

4. **Go to**: `http://localhost:3000`

## Step 3: Test the App

### Test 1: Landing Page
- ✅ You should see the "Repurposely AI" landing page
- ✅ "Create once. Be everywhere." tagline
- ✅ Get Started and Sign In buttons

### Test 2: Create Account
1. Click **"Get Started"** or **"Sign Up"**
2. Enter your email: `test@example.com`
3. Enter password: `password123` (minimum 6 characters)
4. Confirm password: `password123`
5. Click **"Create Account"**

**Expected**: Redirects to `/dashboard` ✅

### Test 3: Generate Content
1. Paste this test content:
   ```
   AI is revolutionizing how creators work. Instead of spending hours manually adapting content for each platform, AI can do it in seconds. This saves time and increases reach across all channels.
   ```

2. Select 2-3 platforms (Instagram, LinkedIn, Twitter)

3. Click **"Generate Content"**

4. **Wait 5-15 seconds**

**Expected**: 
- Loading spinner appears
- Content generates for each platform
- You can copy or download each one
- Generation appears in History section below ✅

### Test 4: Logout & Login
1. Click **"Sign Out"** (top right)
2. Click **"Sign In"**
3. Enter same email/password
4. Click **"Sign In"**

**Expected**: Back in dashboard with your history ✅

---

## ✅ SUCCESS! 

If all 4 tests passed, everything is working perfectly! 🎉

---

# 🆘 Troubleshooting Common Issues

## Error: "Firebase: Error (auth/invalid-api-key)"

**Problem**: Firebase API key is wrong or has extra spaces

**Solution**:
1. Open `.env.local`
2. Check `NEXT_PUBLIC_FIREBASE_API_KEY=...`
3. Make sure:
   - No quotes around the value
   - No spaces before or after `=`
   - Copied the FULL key from Firebase
4. Save the file
5. Stop the server (Ctrl+C in Command Prompt)
6. Run `npm run dev` again

## Error: "OpenAI API Error: 401 Unauthorized"

**Problem**: OpenAI API key is wrong or billing not set up

**Solution**:
1. Check your OpenAI API key in `.env.local`
2. Go to https://platform.openai.com/account/billing
3. Make sure payment method is added
4. Check your key at https://platform.openai.com/api-keys
5. Create a new key if needed
6. Update `.env.local` with the new key

## Error: "Permission denied" when generating

**Problem**: Firestore security rules not published

**Solution**:
1. Go to Firebase Console
2. Click "Firestore Database"
3. Click "Rules" tab
4. Make sure rules are published (click "Publish" if not)

## App won't start / "Module not found"

**Problem**: Dependencies not installed correctly

**Solution**:
```bash
# Stop the server (Ctrl+C)
# Delete node_modules and .next folders
rmdir /s node_modules
rmdir /s .next

# Reinstall
npm install

# Try again
npm run dev
```

## Can't find .env.local file

**Problem**: Windows hides files starting with `.`

**Solution**:
1. Open File Explorer
2. Go to `C:\Repurposely AI`
3. Click "View" tab
4. Check "Hidden items"
5. Check "File name extensions"
6. You should now see `.env.local`

---

# 📝 Quick Reference Card

Save this for later:

## Starting the App
```bash
cd "C:\Repurposely AI"
npm run dev
```
Then go to: http://localhost:3000

## Stopping the App
Press `Ctrl + C` in Command Prompt

## File Locations
- Project folder: `C:\Repurposely AI`
- Environment file: `C:\Repurposely AI\.env.local`
- Never upload: `.env.local` (keep it secret!)

## Important URLs
- Firebase Console: https://console.firebase.google.com
- OpenAI Dashboard: https://platform.openai.com
- OpenAI Usage: https://platform.openai.com/usage
- Your Local App: http://localhost:3000

---

# 🎓 Understanding What You Just Did

### Firebase
- **What**: Google's service for user login and storing data
- **Why**: So each user has their own account and can save their generations
- **Cost**: Free for small apps (50,000 reads/day)

### OpenAI
- **What**: The AI company that powers ChatGPT
- **Why**: To generate the platform-specific content
- **Cost**: About $0.001 per generation (very cheap)

### .env.local
- **What**: A file with secret keys
- **Why**: So your app can talk to Firebase and OpenAI
- **Important**: Never share this file or upload it online!

### API Keys
- **What**: Like passwords for services
- **Why**: Lets your app use Firebase and OpenAI on your behalf
- **Security**: Keep them secret, never share them

---

# 🚀 Next Step: Deploy to the Internet!

Once everything works locally, follow **DEPLOYMENT.md** to put your app online so others can use it!

---

**Still confused?** That's okay! Re-read this guide slowly, one section at a time. You got this! 💪

**Questions about a specific error?** Check the Troubleshooting section above.

**Ready to deploy?** See **DEPLOYMENT.md** for putting your app online.

---

*You just completed the hardest part! Everything else is easier from here.* 🎉
