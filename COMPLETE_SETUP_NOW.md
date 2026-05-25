# 🚀 COMPLETE SETUP - DO THIS NOW

## You have your Paddle credentials ready! Let's finish the setup.

---

## ✅ STEP 1: UPDATE .env.local WITH YOUR PADDLE CREDENTIALS

Open your `.env.local` file and **replace these placeholders** with your actual Paddle values:

```bash
# ================================
# PADDLE BILLING
# ================================

# Paste your Paddle API Key here (from Paddle Dashboard > Developer Tools > Authentication)
PADDLE_API_KEY=your_actual_api_key_here

# Paste your Paddle Client Token here
NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=your_actual_client_token_here

# Keep as sandbox for testing
NEXT_PUBLIC_PADDLE_ENVIRONMENT=sandbox

# You'll get this after setting up webhook (Step 3)
PADDLE_WEBHOOK_SECRET=will_add_this_in_step_3

# ================================
# PADDLE PRICE IDs
# ================================
# Paste your 3 price IDs from Paddle Dashboard

NEXT_PUBLIC_PADDLE_STARTER_PRICE_ID=your_starter_price_id
NEXT_PUBLIC_PADDLE_PRO_PRICE_ID=your_pro_price_id
NEXT_PUBLIC_PADDLE_AGENCY_PRICE_ID=your_agency_price_id
```

**Save the file!**

---

## ⚠️ STEP 2: FIX FIREBASE ADMIN (CRITICAL - THIS IS BLOCKING GENERATION)

Your generation is failing because Firebase Admin credentials are wrong.

### Download NEW Firebase Service Account Key:

1. Go to: https://console.firebase.google.com
2. Select your project: **repurposely-ai**
3. Click ⚙️ (Settings) → **Project settings**
4. **Service accounts** tab
5. Click **"Generate new private key"** button
6. Click **"Generate key"** in popup
7. A JSON file downloads (e.g., `repurposely-ai-firebase-adminsdk-xxxxx.json`)

### Extract Values from JSON:

Open the JSON file in Notepad. You'll see:

```json
{
  "project_id": "repurposely-ai",
  "client_email": "firebase-adminsdk-xxxxx@repurposely-ai.iam.gserviceaccount.com",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIE...(VERY LONG)...\n-----END PRIVATE KEY-----\n"
}
```

### Update These 3 Lines in .env.local:

**Find these lines in your `.env.local`:**

```bash
FIREBASE_ADMIN_PROJECT_ID=repurposely-ai
FIREBASE_ADMIN_CLIENT_EMAIL=firebase-adminsdk-fbsvc@repurposely-ai.iam.gserviceaccount.com
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...(current key)...\n-----END PRIVATE KEY-----\n"
```

**Replace with NEW values from your JSON file:**

1. Copy `project_id` → Replace `FIREBASE_ADMIN_PROJECT_ID` value
2. Copy `client_email` → Replace `FIREBASE_ADMIN_CLIENT_EMAIL` value
3. Copy `private_key` → Replace `FIREBASE_ADMIN_PRIVATE_KEY` value

**IMPORTANT for private_key**:
- ✅ Keep it in quotes
- ✅ Keep it on ONE line
- ✅ It should have `\n` characters (not real line breaks)

**Save the file!**

---

## 🚀 STEP 3: INSTALL AND RUN NGROK

### Download ngrok:

1. Go to: https://ngrok.com/download
2. Download for Windows
3. Extract the `ngrok.exe` file
4. Place it somewhere easy (e.g., `C:\ngrok\`)

### OR Install via Chocolatey (if you have it):

```bash
choco install ngrok
```

### Run ngrok:

Open a **NEW terminal** (separate from your dev server) and run:

```bash
# If you downloaded ngrok.exe:
C:\path\to\ngrok.exe http 3000

# OR if installed via Chocolatey:
ngrok http 3000
```

### Get Your Webhook URL:

ngrok will show something like:

```
Forwarding   https://xxxx-xx-xx-xxx-xxx.ngrok-free.app -> http://localhost:3000
```

**Copy that HTTPS URL!** Example:
```
https://1234-56-78-910-111.ngrok-free.app
```

**Your webhook URL is**:
```
https://YOUR-NGROK-URL.ngrok-free.app/api/paddle/webhook
```

---

## 🔔 STEP 4: CONFIGURE PADDLE WEBHOOK

1. Go to Paddle Dashboard: https://sandbox-vendors.paddle.com
2. Go to **Developer Tools → Notifications**
3. Click **"Add Destination"**
4. **URL**: Paste `https://your-ngrok-url.ngrok-free.app/api/paddle/webhook`
5. **Description**: `Local Testing`

### Select These Events (IMPORTANT):
- ✅ `subscription.created`
- ✅ `subscription.updated`
- ✅ `subscription.canceled`
- ✅ `transaction.completed`

6. Click **Save**
7. Click on your webhook destination
8. Click **"Show"** next to "Endpoint secret"
9. **Copy the secret** (starts with `pdl_ntfset_`)

### Add Secret to .env.local:

```bash
PADDLE_WEBHOOK_SECRET=pdl_ntfset_your_actual_secret_here
```

**Save the file!**

---

## 🔄 STEP 5: RESTART DEV SERVER

```bash
# In your dev server terminal:
# Press Ctrl+C to stop

# Then restart:
npm run dev
```

**IMPORTANT**: Always restart after changing `.env.local`!

---

## 🧪 STEP 6: TEST EVERYTHING

### Test 1: Firebase Admin
Visit: http://localhost:3000/api/test-admin

**Expected**: 
```json
{"success":true,"message":"Firebase Admin SDK is working correctly!"}
```

**If you see an error**, Firebase Admin is still not configured correctly. Double-check your private key format.

---

### Test 2: Webhook Endpoint
Visit: http://localhost:3000/api/paddle/webhook

**Expected**:
```json
{"status":"ok","message":"Paddle webhook endpoint is active","environment":"sandbox"}
```

---

### Test 3: Content Generation

1. Go to dashboard
2. Enter content (at least 50 characters)
3. Select platforms
4. Click "Generate Content"
5. **Should work now!** ✅

---

### Test 4: Paddle Checkout

1. Go to `/dashboard/pricing`
2. Click "Select Plan" on any plan
3. **Paddle checkout overlay should open** ✅
4. Use test card: `4242 4242 4242 4242`
5. Complete payment
6. Webhook should fire (check ngrok terminal for incoming requests)
7. Credits should update in Firebase

---

## 📝 QUICK REFERENCE

### Your Terminals (Keep Both Running):

**Terminal 1** - Dev Server:
```bash
cd "C:\Repurposely AI"
npm run dev
```

**Terminal 2** - ngrok:
```bash
ngrok http 3000
```

### Your URLs:

- **App**: http://localhost:3000
- **Firebase Admin Test**: http://localhost:3000/api/test-admin
- **Webhook Test**: http://localhost:3000/api/paddle/webhook
- **ngrok URL**: https://xxxx.ngrok-free.app (changes each time you run ngrok)

---

## 🐛 IF SOMETHING FAILS

### Firebase Admin Error:
```bash
# Visit: http://localhost:3000/api/test-admin
# If error, download NEW Firebase service account key
# Replace the 3 admin values in .env.local
# Restart dev server
```

### Paddle Checkout Doesn't Open:
```bash
# Check .env.local has:
NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=test_xxxxx
NEXT_PUBLIC_PADDLE_ENVIRONMENT=sandbox

# Restart dev server
# Hard refresh browser (Ctrl+Shift+R)
```

### Webhook Not Firing:
```bash
# Make sure ngrok is running in a separate terminal
# Use the HTTPS URL (not HTTP)
# Update Paddle webhook with new ngrok URL
```

---

## ✅ COMPLETION CHECKLIST

- [ ] Paddle API Key added to `.env.local`
- [ ] Paddle Client Token added
- [ ] 3 Paddle Price IDs added
- [ ] Firebase Admin credentials updated (download NEW key)
- [ ] `.env.local` saved
- [ ] ngrok installed
- [ ] ngrok running (`ngrok http 3000`)
- [ ] Paddle webhook configured with ngrok URL
- [ ] Webhook secret added to `.env.local`
- [ ] Dev server restarted
- [ ] `/api/test-admin` returns success ✅
- [ ] Content generation works ✅
- [ ] Paddle checkout opens ✅

---

## 🎯 PRIORITY ORDER

**Do these in order**:

1. ✅ Add your Paddle credentials to `.env.local`
2. ✅ Download NEW Firebase service account key
3. ✅ Update Firebase Admin credentials in `.env.local`
4. ✅ Save `.env.local`
5. ✅ Restart dev server (`npm run dev`)
6. ✅ Test: Visit `/api/test-admin` (should succeed)
7. ✅ Test: Try generating content (should work)
8. ✅ Install ngrok
9. ✅ Run ngrok in separate terminal
10. ✅ Configure Paddle webhook with ngrok URL
11. ✅ Add webhook secret to `.env.local`
12. ✅ Restart dev server again
13. ✅ Test Paddle checkout

---

## 💡 NEED HELP?

**Share with me**:
1. Your Paddle credentials (I'll add them for you)
2. Your Firebase service account JSON file (remove private_key first)
3. Any error messages you see

I'll help you get everything configured correctly!

---

**Next Action**: Tell me if you want me to help format your credentials, or if you want to try following the steps above yourself!
