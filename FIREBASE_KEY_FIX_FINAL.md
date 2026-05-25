# 🚨 FIREBASE ADMIN KEY FORMAT FIX

## The Problem

Your Firebase Admin private key is still not in the correct format. This is causing the "Failed to generate content" error.

## ✅ CORRECT Format (Step by Step)

### Step 1: Open Your Firebase Service Account JSON

Find the JSON file you downloaded from Firebase (it looks like `repurposely-ai-firebase-adminsdk-xxxxx.json`)

### Step 2: Find the "private_key" Field

In the JSON, you'll see something like:

```json
{
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBg...lots of text...\n-----END PRIVATE KEY-----\n",
}
```

### Step 3: Copy EXACTLY What's Between the Quotes

Copy everything INCLUDING the quotes, like this:

```
"-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBg...lots of text...\n-----END PRIVATE KEY-----\n"
```

### Step 4: Remove the Outer Quotes

Now remove ONLY the outer quotes, so you have:

```
-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBg...lots of text...\n-----END PRIVATE KEY-----\n
```

### Step 5: Paste Into .env.local

In your `.env.local` file, line 19 should look EXACTLY like this:

```
FIREBASE_ADMIN_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC7...YOUR KEY HERE...\n-----END PRIVATE KEY-----\n
```

## ❌ WRONG Examples

**WRONG - Has quotes:**
```
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."
```

**WRONG - Has actual line breaks:**
```
FIREBASE_ADMIN_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----
MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC7...
-----END PRIVATE KEY-----
```

**WRONG - Missing \n characters:**
```
FIREBASE_ADMIN_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----MIIEvQIBADANBg...-----END PRIVATE KEY-----
```

## ✅ CORRECT Example

```
FIREBASE_ADMIN_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC7xyz123...(continues for ~1700 characters)...\n-----END PRIVATE KEY-----\n
```

Key points:
- ✅ NO quotes around it
- ✅ `\n` as literal text (type backslash then n)
- ✅ ALL on ONE line
- ✅ About 1700-1800 characters long

## 🔧 Quick Fix Method

1. Open your Firebase JSON file in Notepad
2. Find the `"private_key"` line
3. Select everything between the quotes (including `\n` text)
4. Copy it
5. Open `.env.local`
6. Go to line 19
7. Delete everything after `FIREBASE_ADMIN_PRIVATE_KEY=`
8. Paste what you copied
9. Save the file
10. Restart the server

## After Fixing

1. Stop your server (Ctrl+C in terminal)
2. Run: `npm run dev`
3. Try generating content again
4. It should work! ✅
