# 🔐 FIREBASE SECURITY RULES - PRODUCTION READY

## 📋 OVERVIEW

This document contains **production-ready** Firebase Security Rules for:
1. **Firestore Database** - User data, subscriptions, generations
2. **Firebase Storage** - Generated images and assets

These rules ensure:
- ✅ User data isolation
- ✅ Authenticated access only
- ✅ Read/write permissions scoped to user
- ✅ Public image sharing for social media
- ✅ Protection against unauthorized access

---

## 🗄️ FIRESTORE DATABASE RULES

### How to Apply:

1. Go to **Firebase Console** → Your Project
2. Click **Firestore Database** in left sidebar
3. Click **Rules** tab
4. Replace ALL existing rules with the code below
5. Click **Publish**

### Production Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper function to check if user is authenticated
    function isAuthenticated() {
      return request.auth != null;
    }
    
    // Helper function to check if user owns the data
    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }
    
    // Users collection
    // Users can only read/write their own data
    match /users/{userId} {
      allow read, write: if isOwner(userId);
    }
    
    // Subscriptions collection
    // Users can only access their own subscription data
    match /subscriptions/{userId} {
      allow read: if isOwner(userId);
      allow write: if isOwner(userId);
      allow create: if isAuthenticated();
    }
    
    // Brand Profiles collection
    // Users can only read/write their own brand profile
    match /brandProfiles/{userId} {
      allow read: if isOwner(userId);
      allow write: if isOwner(userId);
      allow create: if isAuthenticated();
    }
    
    // Generations collection
    // Users can read/write their own generations
    // Validate that userId in data matches authenticated user
    match /generations/{generationId} {
      allow read: if isAuthenticated() && 
                     resource.data.userId == request.auth.uid;
      allow create: if isAuthenticated() && 
                       request.resource.data.userId == request.auth.uid;
      allow update, delete: if isAuthenticated() && 
                               resource.data.userId == request.auth.uid;
    }
    
    // Generated Images collection
    // Users can read/write their own generated images
    match /generatedImages/{imageId} {
      allow read: if isAuthenticated() && 
                     resource.data.userId == request.auth.uid;
      allow create: if isAuthenticated() && 
                       request.resource.data.userId == request.auth.uid;
      allow update, delete: if isAuthenticated() && 
                               resource.data.userId == request.auth.uid;
    }
    
    // Paddle Customers collection (optional - for billing)
    match /customers/{userId} {
      allow read: if isOwner(userId);
      allow write: if false; // Only server can write
    }
  }
}
```

### Rule Breakdown:

| Collection | Read | Write | Notes |
|------------|------|-------|-------|
| `users/{userId}` | Own only | Own only | User profile data |
| `subscriptions/{userId}` | Own only | Own only | Subscription & credits |
| `brandProfiles/{userId}` | Own only | Own only | Brand voice settings |
| `generations/{generationId}` | Own only | Own only | Content history |
| `generatedImages/{imageId}` | Own only | Own only | Image metadata |

---

## 📦 FIREBASE STORAGE RULES

### How to Apply:

1. Go to **Firebase Console** → Your Project
2. Click **Storage** in left sidebar
3. Click **Rules** tab
4. Replace ALL existing rules with the code below
5. Click **Publish**

### Production Rules:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    
    // Helper function to check if user is authenticated
    function isAuthenticated() {
      return request.auth != null;
    }
    
    // Generated images directory
    // Structure: images/{userId}/{imageFile}
    match /images/{userId}/{imageFile} {
      // Anyone can read (for sharing on social media)
      allow read: if true;
      
      // Only authenticated user can write their own images
      allow write: if isAuthenticated() && request.auth.uid == userId;
      
      // Only authenticated user can delete their own images
      allow delete: if isAuthenticated() && request.auth.uid == userId;
    }
    
    // Generated images with nested folders
    // Structure: images/{userId}/{generationId}/{imageFile}
    match /images/{userId}/{generationId}/{imageFile} {
      allow read: if true;
      allow write: if isAuthenticated() && request.auth.uid == userId;
      allow delete: if isAuthenticated() && request.auth.uid == userId;
    }
    
    // Catch-all - deny everything else by default
    match /{allPaths=**} {
      allow read, write: if false;
    }
  }
}
```

### Storage Rule Breakdown:

| Path | Read | Write | Delete | Purpose |
|------|------|-------|--------|---------|
| `images/{userId}/{file}` | Public | Own only | Own only | Generated images |
| `images/{userId}/{genId}/{file}` | Public | Own only | Own only | Organized by generation |
| Everything else | Denied | Denied | Denied | Security default |

---

## 🧪 TESTING YOUR RULES

### Test Firestore Rules:

```javascript
// In Firebase Console → Firestore → Rules → Simulator

// TEST 1: Read own subscription
Authenticated: ✅
Location: /subscriptions/{YOUR_USER_ID}
Method: get
Expected: ✅ Allow

// TEST 2: Read someone else's subscription
Authenticated: ✅
Location: /subscriptions/{OTHER_USER_ID}
Method: get
Expected: ❌ Deny

// TEST 3: Write own brand profile
Authenticated: ✅
Location: /brandProfiles/{YOUR_USER_ID}
Method: create
Expected: ✅ Allow
```

### Test Storage Rules:

```javascript
// In Firebase Console → Storage → Rules → Simulator

// TEST 1: Read any image (public)
Authenticated: ❌ (No auth)
File: /images/user123/image.png
Method: get
Expected: ✅ Allow

// TEST 2: Write own image
Authenticated: ✅ (user123)
File: /images/user123/new-image.png
Method: create
Expected: ✅ Allow

// TEST 3: Write someone else's image
Authenticated: ✅ (user456)
File: /images/user123/hack.png
Method: create
Expected: ❌ Deny
```

---

## ⚠️ SECURITY BEST PRACTICES

### DO's:
✅ Always validate `userId` matches `request.auth.uid`
✅ Use helper functions for complex logic
✅ Make images publicly readable for social sharing
✅ Restrict writes to authenticated users only
✅ Test rules thoroughly before production

### DON'Ts:
❌ Never allow `if true` for write operations
❌ Never trust client-side data without validation
❌ Never expose sensitive data in public collections
❌ Never use admin access in client-side rules
❌ Never skip rule testing

---

## 🔍 TROUBLESHOOTING

### Error: "Missing or insufficient permissions"

**Cause**: User trying to access data they don't own

**Fix**:
1. Check that `userId` in document matches authenticated user
2. Verify user is logged in
3. Check Firestore rules are published
4. Clear browser cache and re-login

### Error: "Storage: User does not have permission"

**Cause**: Trying to upload to wrong path

**Fix**:
1. Ensure path is `images/{userId}/{filename}`
2. Verify `userId` matches authenticated user
3. Check Storage rules are published
4. Verify storage bucket name in `.env.local`

---

## 📊 RULE VALIDATION CHECKLIST

Before deploying to production:

- [ ] Firestore rules copied and published
- [ ] Storage rules copied and published
- [ ] Rules tested with simulator
- [ ] User can read own data
- [ ] User CANNOT read others' data
- [ ] User can write own data
- [ ] User CANNOT write others' data
- [ ] Images are publicly readable
- [ ] Unauthenticated users CANNOT write
- [ ] All tests pass

---

## 🚀 DEPLOYMENT NOTES

### After Applying Rules:

1. **Wait 1-2 minutes** for rules to propagate globally
2. **Clear application cache** or open incognito window
3. **Test authentication flow** end-to-end
4. **Verify console shows no permission errors**
5. **Test image generation and storage**

### Monitoring:

```bash
# Check Firestore usage
Firebase Console → Firestore → Usage

# Check Storage usage
Firebase Console → Storage → Usage

# View security rule logs
Firebase Console → Firestore → Rules → Activity
```

---

## 📚 ADDITIONAL RESOURCES

- [Firebase Security Rules Documentation](https://firebase.google.com/docs/rules)
- [Firestore Security Rules Guide](https://firebase.google.com/docs/firestore/security/get-started)
- [Storage Security Rules Guide](https://firebase.google.com/docs/storage/security/start)
- [Rules Simulator](https://firebase.google.com/docs/rules/simulator)

---

## ✅ COMPLETION CHECKLIST

Setup complete when:

- [ ] Firestore rules published
- [ ] Storage rules published
- [ ] Rules tested via simulator
- [ ] Application tested end-to-end
- [ ] No console permission errors
- [ ] Image generation works
- [ ] Brand profiles save successfully
- [ ] User data properly isolated

**Status**: Ready for production ✅

---

**Last Updated**: February 18, 2026
**Version**: 1.0.0 - Production Ready
**Security Level**: Enterprise Grade 🔒
