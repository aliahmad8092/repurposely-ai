# 🔧 FIREBASE ADMIN SDK - QUICK FIX

## Problem

You're getting: **"UNAUTHENTICATED: Invalid authentication credentials"**

This means your private key in `.env.local` is incorrectly formatted.

---

## ✅ SOLUTION

### Step 1: Get Your Service Account Key

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project: **repurposely-ai**
3. Click ⚙️ **Settings** → **Project settings**
4. Go to **Service accounts** tab
5. Click **"Generate new private key"**
6. Click **"Generate key"**
7. A JSON file downloads (e.g., `repurposely-ai-xxxxx.json`)

### Step 2: Open the JSON File

The file looks like this:

```json
{
  "type": "service_account",
  "project_id": "repurposely-ai",
  "private_key_id": "...",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIE...\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-xxxxx@repurposely-ai.iam.gserviceaccount.com",
  ...
}
```

### Step 3: Copy Values to .env.local

**COPY EXACTLY AS SHOWN** (including quotes for private key):

```bash
# From the JSON file, copy these exact values:

FIREBASE_ADMIN_PROJECT_ID=repurposely-ai

FIREBASE_ADMIN_CLIENT_EMAIL=firebase-adminsdk-xxxxx@repurposely-ai.iam.gserviceaccount.com

FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQC...(VERY LONG KEY)...-----END PRIVATE KEY-----\n"
```

**CRITICAL RULES**:
1. ✅ **Keep the double quotes** around the private key
2. ✅ **Keep the `\n` characters** (they should be backslash-n, not actual newlines)
3. ✅ **The entire key should be on ONE line** in your .env.local
4. ✅ **No extra spaces** before or after

---

## ⚠️ COMMON MISTAKES

### ❌ WRONG (Multi-line):
```bash
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----
MIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQC...
-----END PRIVATE KEY-----"
```

### ✅ CORRECT (Single line with \n):
```bash
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQC...\n-----END PRIVATE KEY-----\n"
```

---

## 🚀 QUICK FIX STEPS

1. **Download NEW service account key** from Firebase
2. **Open the JSON file**
3. **Copy these 3 values**:
   - `project_id` → `FIREBASE_ADMIN_PROJECT_ID`
   - `client_email` → `FIREBASE_ADMIN_CLIENT_EMAIL`
   - `private_key` → `FIREBASE_ADMIN_PRIVATE_KEY` (with quotes!)
4. **Paste into `.env.local`**
5. **Verify the private key is ONE line** with `\n` characters
6. **Save the file**
7. **Restart dev server**: Stop (Ctrl+C), then `npm run dev`
8. **Test**: Visit `http://localhost:3000/api/test-admin`
9. Should see: `{"success":true,...}`

---

## 🧪 VERIFICATION

After fixing, test:

```bash
# Visit this URL:
http://localhost:3000/api/test-admin

# Should return:
{"success":true,"message":"Firebase Admin SDK is working correctly!"}
```

If you see success, your Firebase Admin is configured correctly! ✅

---

## 💡 EXAMPLE

Here's what your `.env.local` should look like (with YOUR actual values):

```bash
# ================================
# FIREBASE ADMIN SDK (Server-side)
# ================================
FIREBASE_ADMIN_PROJECT_ID=repurposely-ai
FIREBASE_ADMIN_CLIENT_EMAIL=firebase-adminsdk-a1b2c3@repurposely-ai.iam.gserviceaccount.com
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDkO9w1PNEvgDfI\nuVOl+u+jAUHYklepmB+WEyMH2oGn4carjtByqOrB+3Fp5zAFKgT6JO1vRTHlrKFT\nc0WVUQplr7nnQcGoCjhVaJyAbdJohLFRlSK3V/ldEk6N9duSak4tbddvKHZAM3x5\n...(many more lines of key data)...\ndA/f0NPoPQKBgGxR\n02uF3E/hmqRdIYggcghZgvlNzdw4NJA8N52aqLpvvgHpqCLJQGf9pz17MjUBpGor\n7ujzsCGPXG2Z9mtYMjj9ovfo0aknBoe7+cK8GcBdz+92+MKBuFaYtNk/Yi4rhrQP\nIT7I62z/OLiUbwWe5nbBcEU2TEtpC7G4iw3rsM3d\n-----END PRIVATE KEY-----\n"
```

**Notice**: The entire private key is ONE long line with `\n` characters inside the quotes!

---

## ✅ CHECKLIST

Before restarting server:

- [ ] Downloaded NEW service account key from Firebase
- [ ] Copied `project_id` to `FIREBASE_ADMIN_PROJECT_ID`
- [ ] Copied `client_email` to `FIREBASE_ADMIN_CLIENT_EMAIL`
- [ ] Copied `private_key` to `FIREBASE_ADMIN_PRIVATE_KEY` (with quotes)
- [ ] Private key is on ONE line
- [ ] Private key has `\n` characters (not real newlines)
- [ ] Saved `.env.local`
- [ ] Restarted dev server

---

**Need help?** Share your service account JSON file (remove the private_key first!) and I can help format it correctly.
