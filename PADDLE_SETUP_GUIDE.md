# 🎯 PADDLE BILLING SETUP GUIDE

## Complete Guide to Configuring Paddle for Repurposely AI

This guide walks you through setting up Paddle Billing (Merchant of Record) for your SaaS application.

---

## 📋 TABLE OF CONTENTS

1. [Why Paddle?](#why-paddle)
2. [Prerequisites](#prerequisites)
3. [Paddle Account Setup](#paddle-account-setup)
4. [Creating Products & Prices](#creating-products--prices)
5. [Getting API Keys](#getting-api-keys)
6. [Configuring Webhooks](#configuring-webhooks)
7. [Environment Variables](#environment-variables)
8. [Testing with Sandbox](#testing-with-sandbox)
9. [Going Live](#going-live)
10. [Troubleshooting](#troubleshooting)

---

## 🎯 WHY PADDLE?

Paddle acts as your **Merchant of Record**, which means they:

- ✅ Handle all sales tax/VAT calculations globally
- ✅ Manage PCI compliance
- ✅ Process payments in 100+ currencies
- ✅ Handle refunds and disputes
- ✅ Provide customer support for billing
- ✅ Send invoices automatically
- ✅ Manage subscriptions and recurring billing

**You focus on your product. Paddle handles the payments.**

---

## 📦 PREREQUISITES

Before starting, ensure you have:

- [ ] A Paddle account (Sandbox for testing)
- [ ] Firebase project configured
- [ ] Application deployed (or localhost for testing)
- [ ] Access to your `.env.local` file

---

## 🚀 PADDLE ACCOUNT SETUP

### Step 1: Create a Paddle Account

1. Go to [https://paddle.com](https://paddle.com)
2. Click "Get Started" or "Sign Up"
3. Choose "Start with Paddle Billing"
4. Complete account registration
5. Verify your email

### Step 2: Access Sandbox Environment

For testing, Paddle provides a Sandbox environment:

1. Log into Paddle Dashboard
2. Top-right corner: Switch to **Sandbox** mode
3. You'll see a banner indicating "Sandbox Mode"

**IMPORTANT**: Always test in Sandbox before going live!

---

## 🏷️ CREATING PRODUCTS & PRICES

Paddle uses a **Product → Price** model. Let's create your 3 plans.

### Step 1: Create Products

1. Go to **Catalog → Products**
2. Click **"Create Product"**

**Create 3 products:**

#### Product 1: Starter Plan
- **Name**: `Starter Plan`
- **Description**: `Perfect for individuals and small creators`
- **Tax category**: `Software as a Service (SaaS)`
- Click **Save**

#### Product 2: Pro Plan
- **Name**: `Pro Plan`
- **Description**: `For professional content creators and marketers`
- **Tax category**: `Software as a Service (SaaS)`
- **Mark as "Recommended"** (optional)
- Click **Save**

#### Product 3: Agency Plan
- **Name**: `Agency Plan`
- **Description**: `For agencies and teams managing multiple brands`
- **Tax category**: `Software as a Service (SaaS)`
- Click **Save**

### Step 2: Create Prices for Each Product

For **each product**, create a recurring price:

1. Click on the product
2. Go to **Prices** tab
3. Click **"Add Price"**

**Configure each price:**

| Field | Value |
|-------|-------|
| **Billing cycle** | Monthly |
| **Price** | $19 (Starter), $49 (Pro), $149 (Agency) |
| **Currency** | USD (add more currencies if needed) |
| **Trial period** | None (we handle trials with free credits) |
| **Status** | Active |

4. Click **Save**
5. **Copy the Price ID** (format: `pri_xxxxxxxxxxxxx`)

**IMPORTANT**: Save these Price IDs - you'll need them for environment variables!

```
Starter Price ID: pri_01xxxxx...
Pro Price ID: pri_01xxxxx...
Agency Price ID: pri_01xxxxx...
```

---

## 🔑 GETTING API KEYS

### Step 1: Get API Key (Server-side)

1. Go to **Developer Tools → Authentication**
2. Click **"Create API Key"**
3. Name it: `Repurposely AI Backend`
4. **Copy the API key** (starts with `live_` or `test_`)
5. Store securely - it won't be shown again!

This goes in: `PADDLE_API_KEY`

### Step 2: Get Client Token (Frontend)

1. Same page: **Developer Tools → Authentication**
2. Under **"Client-side tokens"**
3. Click **"Create Token"**
4. Name it: `Repurposely AI Frontend`
5. **Copy the token**

This goes in: `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN`

---

## 🔔 CONFIGURING WEBHOOKS

Webhooks are **CRITICAL** - they update your database when payments succeed, subscriptions renew, etc.

### Step 1: Get Webhook URL

Your webhook endpoint is:
```
https://yourdomain.com/api/paddle/webhook
```

**For local testing**, use [ngrok](https://ngrok.com) or similar:
```bash
ngrok http 3000
# Use the HTTPS URL: https://xxxx.ngrok.io/api/paddle/webhook
```

### Step 2: Configure in Paddle

1. Go to **Developer Tools → Notifications**
2. Click **"Add Destination"**
3. **Destination URL**: Paste your webhook URL
4. **Description**: `Repurposely AI Production Webhook`

### Step 3: Select Events

Check these events (REQUIRED):

- ✅ `subscription.created`
- ✅ `subscription.updated`
- ✅ `subscription.canceled`
- ✅ `subscription.paused`
- ✅ `subscription.resumed`
- ✅ `transaction.completed`
- ✅ `transaction.updated`
- ✅ `transaction.payment_failed`

### Step 4: Get Webhook Secret

1. After saving, click on your webhook
2. Under **"Endpoint secret"**, click **"Show"**
3. **Copy the secret key**

This goes in: `PADDLE_WEBHOOK_SECRET`

---

## ⚙️ ENVIRONMENT VARIABLES

Update your `.env.local` file:

```bash
# ================================
# PADDLE BILLING
# ================================

# Server-side API Key (from Developer Tools → Authentication)
PADDLE_API_KEY=live_xxxxxxxxxxxxxxxxxxxxxx

# Client-side Token (from Developer Tools → Authentication)
NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=test_xxxxxxxxxxxxxxxxxxxxxx

# Environment: 'sandbox' for testing, 'production' for live
NEXT_PUBLIC_PADDLE_ENVIRONMENT=sandbox

# Webhook Secret (from Developer Tools → Notifications)
PADDLE_WEBHOOK_SECRET=pdl_ntfset_xxxxxxxxxxxxxxxxxxxxxx

# ================================
# PADDLE PRICE IDs
# ================================

# From Catalog → Products → [Product] → Prices
NEXT_PUBLIC_PADDLE_STARTER_PRICE_ID=pri_01xxxxxxxxxxxxx
NEXT_PUBLIC_PADDLE_PRO_PRICE_ID=pri_01xxxxxxxxxxxxx
NEXT_PUBLIC_PADDLE_AGENCY_PRICE_ID=pri_01xxxxxxxxxxxxx

# Your app URL (for redirects)
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

**For local development:**
```bash
NEXT_PUBLIC_PADDLE_ENVIRONMENT=sandbox
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 🧪 TESTING WITH SANDBOX

### Using Paddle's Test Cards

In Sandbox mode, use these test card numbers:

**Successful Payment:**
```
Card: 4242 4242 4242 4242
Expiry: Any future date (e.g., 12/25)
CVV: Any 3 digits (e.g., 123)
ZIP: Any (e.g., 12345)
```

**Failed Payment:**
```
Card: 4000 0000 0000 0002
```

### Test Flow

1. **Start dev server**:
   ```bash
   npm run dev
   ```

2. **Register a test user**:
   - Go to `http://localhost:3000/auth/register`
   - Create account with test email

3. **Go to Pricing**:
   - Navigate to `/dashboard/pricing`
   - Click "Select Plan" on any paid plan

4. **Complete Checkout**:
   - Paddle overlay should open
   - Use test card above
   - Complete payment

5. **Verify Webhook**:
   - Check server console for webhook logs
   - Check Firebase: `subscriptions` collection
   - User's credits should be updated

6. **Test Generation**:
   - Generate content
   - Verify credits deduct
   - Check regeneration works

---

## 🌐 GOING LIVE

When ready for production:

### Step 1: Switch to Production

1. In Paddle Dashboard, switch from **Sandbox** to **Production** (top-right)
2. Complete Paddle verification (business details, payout info)
3. Create **NEW** products and prices in Production
4. Get **NEW** API keys and webhook secret for Production

### Step 2: Update Environment Variables

```bash
# Switch environment
NEXT_PUBLIC_PADDLE_ENVIRONMENT=production

# Use PRODUCTION keys (different from sandbox)
PADDLE_API_KEY=live_xxxxx...
NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=live_xxxxx...
PADDLE_WEBHOOK_SECRET=pdl_ntfset_xxxxx...

# Use PRODUCTION price IDs
NEXT_PUBLIC_PADDLE_STARTER_PRICE_ID=pri_01xxxxx...
NEXT_PUBLIC_PADDLE_PRO_PRICE_ID=pri_01xxxxx...
NEXT_PUBLIC_PADDLE_AGENCY_PRICE_ID=pri_01xxxxx...

# Production URL
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

### Step 3: Update Webhook URL

1. Go to **Developer Tools → Notifications**
2. Update webhook URL to production domain
3. Test with a real purchase (use your own card)

### Step 4: Verify Everything

- [ ] Checkout opens correctly
- [ ] Real payment processes
- [ ] Webhook fires and updates database
- [ ] Credits are added
- [ ] Subscription shows in account
- [ ] Content generation works

---

## 🐛 TROUBLESHOOTING

### Issue: Paddle checkout doesn't open

**Check:**
- `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN` is set
- `NEXT_PUBLIC_PADDLE_ENVIRONMENT` is correct
- Console errors in browser
- Run: `console.log(PADDLE_CONFIG)` to verify config

**Fix:**
- Restart dev server after changing `.env.local`
- Verify token is valid in Paddle Dashboard
- Check network tab for Paddle.js loading

---

### Issue: Webhook not receiving events

**Check:**
- Webhook URL is publicly accessible
- Using HTTPS (required for production)
- Webhook secret matches `.env.local`
- Events are selected in Paddle Dashboard

**Fix:**
```bash
# Test webhook locally with ngrok
ngrok http 3000

# Update Paddle webhook URL to ngrok URL
# Example: https://xxxx.ngrok.io/api/paddle/webhook
```

**Debug:**
```bash
# Check webhook endpoint
curl https://yourdomain.com/api/paddle/webhook

# Should return:
# {"status":"ok","message":"Paddle webhook endpoint is active"}
```

---

### Issue: Credits not updating after payment

**Check:**
- Webhook is firing (check server logs)
- `transaction.completed` event is enabled
- Firebase Admin SDK is configured
- Price ID matches your environment variables

**Debug:**
1. Check server console for webhook logs
2. Check Firebase `subscriptions` collection
3. Look for `userId` in webhook payload custom_data

---

### Issue: "Invalid signature" webhook error

**Check:**
- `PADDLE_WEBHOOK_SECRET` matches Paddle Dashboard
- Webhook secret is for correct environment (sandbox vs production)
- No extra spaces or quotes in `.env.local`

**Fix:**
```bash
# Regenerate webhook secret in Paddle Dashboard
# Update PADDLE_WEBHOOK_SECRET in .env.local
# Restart server
```

---

## 📊 MONITORING & ANALYTICS

### Paddle Dashboard

Monitor your business from Paddle Dashboard:

1. **Overview**: Revenue, customers, subscriptions
2. **Transactions**: All payments
3. **Subscriptions**: Active, canceled, churned
4. **Reports**: Detailed analytics

### Firebase Console

Check your database:

1. Go to Firestore
2. Collection: `subscriptions`
3. Verify:
   - `plan` matches purchased plan
   - `credits` equals plan credits
   - `subscriptionStatus` is `active`
   - `paddleSubscriptionId` exists

---

## 🎯 CHECKLIST FOR LAUNCH

Before launching to customers:

- [ ] Paddle account verified and approved
- [ ] All products created in **Production**
- [ ] All prices created with correct amounts
- [ ] API keys generated for **Production**
- [ ] Webhook configured with production URL
- [ ] Environment variables updated to **Production**
- [ ] Tested real purchase with real card
- [ ] Webhook fires and updates database correctly
- [ ] Credits system works
- [ ] Subscription shows in account page
- [ ] Cancellation flow tested
- [ ] Refund process understood
- [ ] Customer support plan in place

---

## 📚 ADDITIONAL RESOURCES

### Paddle Documentation
- [Paddle Docs](https://developer.paddle.com/)
- [Paddle.js Guide](https://developer.paddle.com/paddlejs/overview)
- [Webhook Events](https://developer.paddle.com/webhooks/overview)
- [Testing Guide](https://developer.paddle.com/concepts/sell/test-mode)

### Support
- Paddle Support: support@paddle.com
- Paddle Community: [https://paddle.com/community](https://paddle.com/community)

---

## 🎉 YOU'RE READY!

Your Paddle billing is now configured. You have:

✅ Merchant of Record handling taxes and compliance  
✅ Professional subscription billing  
✅ Secure webhook-driven updates  
✅ Credit-based usage system  
✅ Production-ready payment flow  

**Time to start accepting payments and growing your SaaS!** 🚀

---

*Last Updated: February 13, 2026*  
*For support, contact: support@repurposely.ai*
