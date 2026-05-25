# 🚨 FIX ALL ERRORS - STEP BY STEP

## 🎯 YOU HAVE 3 ERRORS - HERE'S HOW TO FIX THEM ALL

---

## ❌ ERROR 1: Firebase: Error (auth/invalid-credential)

### Possible Causes:
1. Wrong email/password
2. Account doesn't exist
3. Firebase Auth configuration issue

### Fix:

**Option A - Register New Account:**
1. Go to: http://localhost:3000/auth/register
2. Create NEW account with:
   - Email: your-email@example.com
   - Password: At least 6 characters
3. Should redirect to dashboard automatically

**Option B - Reset Existing Account:**
1. Go to Firebase Console: https://console.firebase.google.com/
2. Click your project: **repurposely-ai**
3. Click **Authentication** (left sidebar)
4. Find your user
5. Click the **3 dots** → "Reset password"
6. Try logging in with new password

---

## ❌ ERROR 2 & 3: Missing or insufficient permissions

**This is THE MAIN ISSUE!** You haven't updated Firestore security rules yet.

### Fix (2 Minutes - CRITICAL):

#### STEP 1: Go to Firebase Console
1. https://console.firebase.google.com/
2. Click **repurposely-ai** project
3. Click **Firestore Database** in left sidebar

#### STEP 2: Update Rules
1. Click the **"Rules"** tab (at the top)
2. **DELETE ALL existing rules**
3. **PASTE THIS EXACTLY**:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }
    
    // Users collection
    match /users/{userId} {
      allow read, write: if isOwner(userId);
    }
    
    // Subscriptions collection
    match /subscriptions/{userId} {
      allow read, write: if isOwner(userId);
    }
    
    // Brand Profiles collection
    match /brandProfiles/{userId} {
      allow read, write: if isOwner(userId);
    }
    
    // Generations collection
    match /generations/{generationId} {
      allow read: if isAuthenticated() && resource.data.userId == request.auth.uid;
      allow create: if isAuthenticated() && request.resource.data.userId == request.auth.uid;
      allow update, delete: if isAuthenticated() && resource.data.userId == request.auth.uid;
    }
    
    // Generated Images collection
    match /generatedImages/{imageId} {
      allow read: if isAuthenticated() && resource.data.userId == request.auth.uid;
      allow create: if isAuthenticated() && request.resource.data.userId == request.auth.uid;
      allow update, delete: if isAuthenticated() && resource.data.userId == request.auth.uid;
    }
  }
}
```

4. Click **"Publish"** button (top right)
5. Wait for "Rules published successfully" message

#### STEP 3: Update Storage Rules
1. Click **Storage** in left sidebar
2. Click **"Rules"** tab
3. **DELETE ALL existing rules**
4. **PASTE THIS EXACTLY**:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    
    // Generated images - publicly readable, user writable
    match /images/{userId}/{imageFile} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    match /images/{userId}/{generationId}/{imageFile} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

5. Click **"Publish"** button
6. Wait for success message

---

## ✅ VERIFICATION CHECKLIST

After fixing Firebase rules:

1. **Refresh your app** (F5 or reload browser)
2. **Register new account** (or login)
3. Should see dashboard without errors
4. Browser console should NOT show permission errors
5. Terminal should NOT show UNAUTHENTICATED errors

---

## 🔧 ALSO: Firebase Admin Key

Based on your terminal output, your Firebase Admin key is **EXPIRED**.

### Quick Fix:

1. Go to: https://console.firebase.google.com/
2. Project settings → Service accounts
3. Click **"Generate new private key"**
4. Download JSON file
5. Copy `private_key` value (keep `\n` as text)
6. Update line 19 in `.env.local`
7. Restart server

---

## 🎯 DO THIS IN ORDER:

### Priority 1: Update Firestore Rules (2 min) ⭐ **DO THIS FIRST!**
- Without this, nothing works
- Follow steps above for Firestore + Storage rules

### Priority 2: Generate New Firebase Admin Key (3 min)
- Your current key is expired
- Download new JSON, update .env.local

### Priority 3: Register Fresh Account (1 min)
- Create new account to test
- Should work after rules are updated

### Priority 4: Add Hugging Face API Key (if not done)
- In `.env.local` line 31
- Get FREE key: https://huggingface.co/settings/tokens

### Priority 5: Restart Server
```bash
Ctrl + C
npm run dev
```

---

## ✅ AFTER ALL FIXES

You should see in terminal:
```
✅ Firebase Admin SDK initialized successfully!
✅ Firestore connection verified!
```

And in browser:
- ✅ Can login/register
- ✅ Can access dashboard
- ✅ Can generate content (2 generations)
- ✅ Can generate images (1 per generation, 2 total)
- ✅ No permission errors

---

## 🚀 ESTIMATED TIME

- Firestore rules: 2 minutes
- Storage rules: 1 minute  
- New Firebase Admin key: 3 minutes
- Hugging Face key: Already done
- Testing: 2 minutes

**Total: 8 minutes** to fully working app!

---

**Your immediate action**: Update Firestore security rules (Priority 1) - this is blocking everything!
