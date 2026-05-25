# 🔥 UPDATED FIRESTORE SECURITY RULES
# Including User Profiles Support

## ⚠️ IMPORTANT: Apply These Rules Now

These rules include support for the new User Profiles feature (avatar, full name, username).

---

## 📋 How to Update:

1. Go to: https://console.firebase.google.com
2. Select your project: **"repurposely-ai"**
3. Click **"Firestore Database"** → **"Rules"** tab
4. **Replace ALL rules** with the rules below
5. Click **"Publish"**

---

## 🔒 COPY THESE RULES:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // User Profiles - users can read/write their own profile
    match /userProfiles/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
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

---

## ✅ What Changed:

### NEW: User Profiles Collection
```javascript
match /userProfiles/{userId} {
  allow read, write: if request.auth != null && request.auth.uid == userId;
}
```

This allows users to:
- ✅ Create their profile during signup (fullName, username, avatarColor)
- ✅ Read their own profile for displaying in navbar
- ✅ Update their profile if needed in the future

---

## 🔒 Complete Security Model:

| Collection       | User Can Read | User Can Write | Server Can Write |
|------------------|---------------|----------------|------------------|
| userProfiles     | ✅ Own only   | ✅ Own only    | ✅ Yes           |
| brandProfiles    | ✅ Own only   | ✅ Own only    | ✅ Yes           |
| subscriptions    | ✅ Own only   | ❌ No          | ✅ Yes           |
| generations      | ✅ Own only   | ✅ Own only    | ✅ Yes           |

---

## 📝 What Each Collection Stores:

### `userProfiles/{userId}`
- Full Name
- Username
- Email
- Avatar Color
- Created/Updated timestamps

### `brandProfiles/{userId}`
- Brand Tone
- Niche
- Target Audience
- Writing Style Notes

### `subscriptions/{userId}`
- Plan (starter, pro, agency)
- Credits remaining
- Subscription status
- Paddle IDs

### `generations/{generationId}`
- Original content
- Generated outputs
- Platforms
- Timestamps

---

## ⚡ Action Required:

**YOU MUST UPDATE THESE RULES NOW** for the new user profile system to work!

Without updating, users will see:
- ❌ "Failed to load user profile" errors
- ❌ Email displayed instead of name in navbar
- ❌ No avatar in navbar

After updating:
- ✅ Beautiful avatar with first letter of name
- ✅ Full name displayed in navbar
- ✅ Elegant dropdown menu
- ✅ Professional SaaS feel

---

## 🧪 Test After Updating:

1. **Create a new account** with Full Name and Username
2. **Check navbar** - should show avatar with first letter
3. **Click avatar** - should see dropdown with name, username, email
4. **Go to Settings** - should load without errors
5. **Generate content** - should work normally

---

**Time Required**: 2 minutes
**Impact**: CRITICAL - Required for new features to work
**Priority**: HIGH - Do this before testing the new signup flow
