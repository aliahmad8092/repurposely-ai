# 🚀 QUICK START: Paddle Billing

## Get Up and Running in 15 Minutes

This is your express guide to get Paddle working immediately.

---

## ⚡ STEP 1: INSTALL DEPENDENCIES (2 minutes)

```bash
# Stop your development server (Ctrl+C)

# Install all packages including Paddle
npm install

# Should install @paddle/paddle-js and all other dependencies
```

**Verify**:
```bash
# Check package.json - you should see:
# "@paddle/paddle-js": "^1.2.4"
```

---

## ⚡ STEP 2: CREATE PADDLE SANDBOX ACCOUNT (3 minutes)

1. Go to [https://sandbox-vendors.paddle.com/signup](https://sandbox-vendors.paddle.com/signup)
2. Sign up for **Paddle Billing Sandbox**
3. Verify your email
4. Log into Paddle Dashboard
5. **Confirm you're in Sandbox mode** (top-right corner should show "Sandbox")

---

## ⚡ STEP 3: CREATE PRODUCTS & PRICES (5 minutes)

### In Paddle Dashboard:

1. Go to **Catalog → Products**
2. Click **"Create Product"**

### Create 3 Products:

#### Product 1: Starter Plan
- Name: `Starter Plan`
- Description: `Perfect for individuals and small creators`
- Tax category: `Software as a Service (SaaS)`
- **Save**, then click **"Add Price"**:
  - Billing cycle: `Monthly`
  - Amount: `$19`
  - Currency: `USD`
  - **Save** and **copy the Price ID** (starts with `pri_`)

#### Product 2: Pro Plan
- Name: `Pro Plan`
- Description: `For professional content creators and marketers`
- Tax category: `Software as a Service (SaaS)`
- **Save**, then **"Add Price"**:
  - Billing cycle: `Monthly`
  - Amount: `$49`
  - Currency: `USD`
  - **Save** and **copy the Price ID**

#### Product 3: Agency Plan
- Name: `Agency Plan`
- Description: `For agencies and teams managing multiple brands`
- Tax category: `Software as a Service (SaaS)`
- **Save**, then **"Add Price"**:
  - Billing cycle: `Monthly`
  - Amount: `$149`
  - Currency: `USD`
  - **Save** and **copy the Price ID**

**SAVE THESE PRICE IDs - YOU'LL NEED THEM NEXT!**

---

## ⚡ STEP 4: GET API KEYS (2 minutes)

1. Go to **Developer Tools → Authentication**

### Get API Key (Server-side):
- Click **"Create API Key"**
- Name: `Repurposely AI Backend`
- **Copy the key** (starts with `test_`)

### Get Client Token (Frontend):
- Under **"Client-side tokens"**
- Click **"Create Token"**
- Name: `Repurposely AI Frontend`
- **Copy the token**

---

## ⚡ STEP 5: CONFIGURE WEBHOOK (3 minutes)

### For Local Testing, Use ngrok:

```bash
# Install ngrok: https://ngrok.com/download
# Or via npm:
npm install -g ngrok

# Run ngrok
ngrok http 3000

# Copy the HTTPS URL (e.g., https://xxxx.ngrok.io)
```

### In Paddle Dashboard:

1. Go to **Developer Tools → Notifications**
2. Click **"Add Destination"**
3. **URL**: `https://your-ngrok-url.ngrok.io/api/paddle/webhook`
4. **Description**: `Local Testing`

### Select These Events:
- ✅ `subscription.created`
- ✅ `subscription.updated`
- ✅ `subscription.canceled`
- ✅ `transaction.completed`

5. **Save**
6. Click on your webhook destination
7. **Show** the endpoint secret
8. **Copy the secret** (starts with `pdl_ntfset_`)

---

## ⚡ STEP 6: UPDATE ENVIRONMENT VARIABLES (1 minute)

Edit your `.env.local` file:

```bash
# ================================
# PADDLE BILLING
# ================================

# Paste your API key here
PADDLE_API_KEY=test_xxxxxxxxxxxxxxxxxxxxx

# Paste your client token here
NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=test_xxxxxxxxxxxxxxxxxxxxx

# Keep as sandbox for testing
NEXT_PUBLIC_PADDLE_ENVIRONMENT=sandbox

# Paste your webhook secret here
PADDLE_WEBHOOK_SECRET=pdl_ntfset_xxxxxxxxxxxxxxxxxxxxx

# ================================
# PADDLE PRICE IDs
# ================================

# Paste your 3 price IDs here
NEXT_PUBLIC_PADDLE_STARTER_PRICE_ID=pri_01xxxxxxxxxxxxx
NEXT_PUBLIC_PADDLE_PRO_PRICE_ID=pri_01xxxxxxxxxxxxx
NEXT_PUBLIC_PADDLE_AGENCY_PRICE_ID=pri_01xxxxxxxxxxxxx

# Keep this for local testing
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Save the file!**

---

## ⚡ STEP 7: START YOUR APP

```bash
# Start dev server
npm run dev

# Should start on http://localhost:3000
```

---

## ⚡ STEP 8: TEST IT (3 minutes)

### 1. Register New User
- Go to `http://localhost:3000/auth/register`
- Create a test account
- Should redirect to dashboard

### 2. Check Trial Credits
- Look at navbar (top-right)
- Should see: `⚡ 5 / 5 credits`

### 3. Test Checkout
- Go to `/dashboard/pricing`
- Click **"Select Plan"** on any plan
- Paddle overlay should open ✅

### 4. Complete Test Payment
In Paddle checkout, use test card:
```
Card: 4242 4242 4242 4242
Expiry: 12/25 (any future date)
CVV: 123
ZIP: 12345
```

### 5. Verify Webhook
- Check your terminal/server logs
- Should see: `📥 Paddle webhook received: transaction.completed`
- Should see: `✅ Transaction completed for user...`

### 6. Check Database
- Go to Firebase Console
- Open Firestore
- Collection: `subscriptions`
- Find your user
- Should see:
  - `plan`: `starter` (or whichever you chose)
  - `credits`: `50` (or plan's credits)
  - `subscriptionStatus`: `active`
  - `paddleSubscriptionId`: exists

### 7. Test Generation
- Go back to dashboard
- Generate some content
- Check credits decrease ✅

---

## ✅ SUCCESS CHECKLIST

If all these work, you're done:

- [ ] npm install completed
- [ ] Paddle Sandbox account created
- [ ] 3 products created with prices
- [ ] API keys copied to `.env.local`
- [ ] Webhook configured and secret saved
- [ ] Dev server starts without errors
- [ ] Pricing page displays 3 plans
- [ ] Clicking "Select Plan" opens Paddle overlay
- [ ] Test payment completes successfully
- [ ] Webhook fires (check server logs)
- [ ] Credits update in Firebase
- [ ] Account page shows correct plan
- [ ] Content generation works

---

## 🐛 TROUBLESHOOTING

### Issue: npm install fails
```bash
# Close all terminals and editors
# Delete node_modules
rm -rf node_modules
# Or on Windows:
rmdir /s /q node_modules

# Reinstall
npm install
```

### Issue: Paddle overlay doesn't open
```bash
# Check .env.local has:
NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=test_xxxxx
NEXT_PUBLIC_PADDLE_ENVIRONMENT=sandbox

# Restart dev server
# Hard refresh browser (Ctrl+Shift+R)
```

### Issue: Webhook not firing
```bash
# Make sure ngrok is running:
ngrok http 3000

# Use the HTTPS URL in Paddle Dashboard
# URL should be: https://xxxx.ngrok.io/api/paddle/webhook
# NOT: http://localhost:3000/api/paddle/webhook
```

### Issue: Credits not updating
```bash
# Check server terminal for webhook logs
# Should see: 📥 Paddle webhook received...

# If no logs, webhook isn't reaching your server
# Verify ngrok URL is correct in Paddle Dashboard
```

---

## 🎯 WHAT'S NEXT?

### You're Ready To:
✅ Accept test payments  
✅ Test subscription flows  
✅ Develop your features  
✅ Test credit system  

### When Ready for Production:
1. Read `PADDLE_SETUP_GUIDE.md` (complete guide)
2. Switch Paddle to Production mode
3. Create production products/prices
4. Update environment variables
5. Deploy your app
6. Update webhook URL to production

---

## 📚 MORE HELP

- **Complete Setup**: See `PADDLE_SETUP_GUIDE.md`
- **Migration Details**: See `PADDLE_MIGRATION_COMPLETE.md`
- **Paddle Docs**: https://developer.paddle.com

---

## 🎉 YOU'RE DONE!

If your test payment went through, **congratulations!** 

Your app now has:
- ✅ Professional subscription billing
- ✅ Global payment acceptance
- ✅ Automatic tax handling
- ✅ Merchant of Record (Paddle)
- ✅ Credit-based usage system

**Time to build your SaaS!** 🚀

---

*Setup Time: ~15 minutes*  
*Difficulty: Easy*  
*Status: Production-Ready*
