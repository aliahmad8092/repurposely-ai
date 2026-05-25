# 🔴 CRITICAL: Fix "Failed to load brand profile" Error

## Root Cause
This error occurs because your **Firestore Security Rules** are not configured to allow users to read/write their brand profiles.

---

## ✅ SOLUTION: Update Firestore Security Rules

### Step 1: Open Firebase Console
1. Go to: https://console.firebase.google.com
2. Click on your project: **"repurposely-ai"**

### Step 2: Navigate to Firestore Rules
1. Click **"Firestore Database"** in the left sidebar
2. Click the **"Rules"** tab at the top
3. You'll see the current security rules

### Step 3: Update the Rules
Replace ALL existing rules with these:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Brand Profiles - users can read/write their own profile
    match /brandProfiles/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Subscriptions - users can read their own subscription
    match /subscriptions/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if false; // Only server can write
    }
    
    // Generations - users can read/write their own generations
    match /generations/{generationId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null;
    }
    
    // Deny all other access by default
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

### Step 4: Publish the Rules
1. Click the **"Publish"** button (top right)
2. Wait for confirmation message

### Step 5: Test Your Application
1. Refresh your application in the browser
2. Go to **Settings** → **Brand Voice**
3. The error should be gone! ✅

---

## 🔒 What These Rules Do

✅ **Brand Profiles**: Users can only access their own brand profile (secure!)
✅ **Subscriptions**: Users can view their subscription, but only the server can modify it
✅ **Generations**: Users can create and view their own content generations
✅ **Default Deny**: Everything else is blocked for maximum security

---

## 🐛 Still Getting Errors?

### Check Browser Console:
1. Press **F12** to open Developer Tools
2. Click **Console** tab
3. Look for specific Firestore error messages
4. Send screenshot if you need more help

### Common Issues:

**"PERMISSION_DENIED"**
→ You didn't update Firestore rules correctly. Double-check Step 3.

**"Missing or insufficient permissions"**
→ Make sure you're logged in to your Firebase account
→ Refresh the page after updating rules

**Rules not taking effect**
→ Wait 30-60 seconds after publishing
→ Hard refresh browser (Ctrl + Shift + R)
→ Clear browser cache

---

## 📝 Notes

- These rules are **production-ready** and secure
- Each user can only access their own data
- Server-side operations (subscriptions) are protected
- You'll need these rules for deployment too!

---

## ⚡ Quick Test

After updating rules, try this in Settings:
1. Change "Brand Tone" to something else
2. Click "Save Brand Profile"
3. Refresh the page
4. Your changes should persist ✅

If this works, your Firestore rules are correctly configured!
