# ⚠️ CRITICAL: Your Firebase Private Key is Invalid

## What's happening?

Your Firebase Admin SDK is initializing correctly (the key format is now correct), BUT Google's servers are rejecting it with "UNAUTHENTICATED" error.

This means **the private key itself is invalid**. This usually happens when:

1. ❌ The service account was deleted and recreated
2. ❌ You're using an old/expired key
3. ❌ The key is from a different Firebase project
4. ❌ The service account doesn't have the right permissions

## ✅ HOW TO FIX (Do this RIGHT NOW)

### Step 1: Generate a BRAND NEW Service Account Key

1. Open Firebase Console: https://console.firebase.google.com/
2. Select your project: **repurposely-ai**
3. Click ⚙️ (gear icon) → **Project Settings**
4. Go to the **Service Accounts** tab
5. Click the blue button: **Generate new private key**
6. A popup will appear. Click **Generate key**
7. A JSON file will download (e.g., `repurposely-ai-firebase-adminsdk-xxxxx-xxxxxxxxx.json`)
8. Save it somewhere safe (like your Desktop)

### Step 2: Open the JSON File

Open the downloaded JSON file in Notepad or any text editor. You'll see something like this:

```json
{
  "type": "service_account",
  "project_id": "repurposely-ai",
  "private_key_id": "abc123...",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBg...(LOTS OF TEXT)...xyz\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-xxxxx@repurposely-ai.iam.gserviceaccount.com",
  "client_id": "...",
  "auth_uri": "...",
  "token_uri": "...",
  "auth_provider_x509_cert_url": "...",
  "client_x509_cert_url": "..."
}
```

### Step 3: Copy These 3 Values

You need:
- `project_id`
- `client_email`
- `private_key` (the entire string including `-----BEGIN` and `-----END`)

### Step 4: Open Your `.env.local` File

It's in your project root: `C:\Repurposely AI\.env.local`

### Step 5: Replace Lines 17-19

Find these lines:
```
FIREBASE_ADMIN_PROJECT_ID=repurposely-ai
FIREBASE_ADMIN_CLIENT_EMAIL=firebase-adminsdk-fbsvc@repurposely-ai.iam.gserviceaccount.com
FIREBASE_ADMIN_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\n...
```

Replace them with:
```
FIREBASE_ADMIN_PROJECT_ID=YOUR_PROJECT_ID_FROM_JSON
FIREBASE_ADMIN_CLIENT_EMAIL=YOUR_CLIENT_EMAIL_FROM_JSON
FIREBASE_ADMIN_PRIVATE_KEY=YOUR_ENTIRE_PRIVATE_KEY_FROM_JSON
```

### Step 6: IMPORTANT - Private Key Format

The private key from the JSON looks like this:
```
"-----BEGIN PRIVATE KEY-----\nMIIE...\n-----END PRIVATE KEY-----\n"
```

**Remove the quotes** and paste it as is. Example:

```
FIREBASE_ADMIN_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC7...(all the text)...xyz\n-----END PRIVATE KEY-----\n
```

Make sure:
- ✅ NO quotes around it
- ✅ The `\n` stays as text (don't replace with actual newlines)
- ✅ It's all on ONE line

### Step 7: Save and Test

1. Save `.env.local`
2. Stop your server (Ctrl+C in the terminal where it's running)
3. Run: `npm run dev`
4. Test: Go to http://localhost:3000/api/test-admin
5. You should see: `{"success":true,"message":"Firebase Admin SDK is working correctly!"}`

---

## 🚨 IF IT STILL DOESN'T WORK

The new service account key MUST work. If you still get errors, please let me know and share:
1. The exact error message
2. The first 50 characters of your private key (just the beginning, for verification)
3. Your client email

---

## Why did this happen?

Most likely, the original service account was deleted or the key was regenerated at some point, making the old key invalid. This is common when setting up Firebase for the first time.

A fresh service account key will definitely work!
