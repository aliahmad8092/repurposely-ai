# 🚨 CRITICAL: Firebase Admin SDK Authentication Error

## Current Issue
Your Firebase Admin SDK private key is not authenticating properly with Google's APIs.

## Root Cause
The private key format is incorrect. This usually happens when:
1. The key was copied with line breaks instead of `\n` characters
2. The key has extra quotes or spaces
3. The key is from an expired or deleted service account

## ✅ HOW TO FIX THIS (STEP BY STEP)

### Step 1: Generate a NEW Firebase Service Account Key

1. Go to: https://console.firebase.google.com/
2. Select your project: **repurposely-ai**
3. Click the gear icon ⚙️ → **Project Settings**
4. Click the **Service Accounts** tab
5. Click **Generate new private key** button
6. Click **Generate key** to download a JSON file
7. Save this file somewhere safe (e.g., `Desktop/repurposely-ai-key.json`)

### Step 2: Extract the THREE Required Values

Open the downloaded JSON file. You'll see something like this:

```json
{
  "type": "service_account",
  "project_id": "repurposely-ai",
  "private_key_id": "...",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIE...LOTS OF TEXT HERE...\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-xxxxx@repurposely-ai.iam.gserviceaccount.com",
  ...
}
```

You need:
- `project_id` (should be `repurposely-ai`)
- `client_email` (starts with `firebase-adminsdk-`)
- `private_key` (the ENTIRE string including `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----`)

### Step 3: Update Your .env.local File

**CRITICAL:** The private key MUST be on ONE LINE with `\n` characters (not actual line breaks).

Open your `.env.local` file and update these three lines:

```
FIREBASE_ADMIN_PROJECT_ID=repurposely-ai
FIREBASE_ADMIN_CLIENT_EMAIL=firebase-adminsdk-XXXXX@repurposely-ai.iam.gserviceaccount.com
FIREBASE_ADMIN_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\nMIIE...YOUR ENTIRE KEY HERE...\n-----END PRIVATE KEY-----\n
```

**IMPORTANT:** 
- NO quotes around the private key
- The `\n` must be literal text (type backslash then n)
- The ENTIRE key must be on ONE SINGLE LINE

### Step 4: Verify the Format

Your private key line should look like this:

```
FIREBASE_ADMIN_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\nMIIEvgIBAD...2000+ characters...VAgN\n-----END PRIVATE KEY-----\n
```

### Step 5: Restart Your Server

1. Stop your development server (Ctrl+C if it's running in a terminal)
2. Run: `npm run dev`
3. Visit: `http://localhost:3000/api/test-admin`
4. You should see: `{"success":true,"message":"Firebase Admin SDK is working correctly!",...}`

## 🔧 Alternative Method (If Copy/Paste Fails)

If you're having trouble with the format, I can create a small script to convert the JSON file for you.

Just let me know and provide the path to your downloaded JSON file.

## ⚠️ Security Note

**NEVER** commit the `.env.local` file or service account JSON to git!
These files contain sensitive credentials that give full access to your Firebase project.
