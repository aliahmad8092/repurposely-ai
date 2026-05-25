# 🚀 QUICK START GUIDE - Testing Production-Ready Features

## Overview

This guide will help you test all the newly implemented production-grade features in Repurposely AI.

---

## 🔧 Prerequisites

### 1. Environment Variables

Ensure your `.env.local` file has all required variables:

```bash
# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Firebase Admin (Server-side)
FIREBASE_ADMIN_PROJECT_ID=your_project_id
FIREBASE_ADMIN_CLIENT_EMAIL=your_service_account_email
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

# OpenAI
OPENAI_API_KEY=sk-...

# Stripe
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PRO_PRICE_ID=price_...
NEXT_PUBLIC_STRIPE_PREMIUM_PRICE_ID=price_...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 2. Start Development Server

```bash
npm run dev
```

---

## ✅ FEATURE TESTING CHECKLIST

### 1. Toast Notification System

**What to Test**: Professional toast notifications appear for all user actions

**Steps**:
1. Navigate to any page
2. Perform any action (generate, save, copy, etc.)
3. Look at the top-right corner
4. **Expected**: Toast notification appears with:
   - ✅ Appropriate icon
   - ✅ Color-coded message
   - ✅ Auto-dismiss after 3 seconds
   - ✅ Manual close button

**Test Cases**:
- ✅ Copy content → "Content copied to clipboard!" (green)
- ✅ Save brand profile → "Brand profile saved successfully!" (green)
- ✅ Generate content → Success message with credits remaining (green)
- ✅ Zero credits → "No credits remaining" (red)
- ✅ Invalid input → Warning message (amber)
- ✅ Network error → Error message (red)

---

### 2. Content Regeneration Feature

**What to Test**: Per-platform content regeneration with credit deduction

**Steps**:
1. Login to dashboard
2. Enter content and select 2+ platforms
3. Click "Generate Content"
4. Wait for generation to complete
5. **Look for the new "🔄 Regenerate" button on each platform card**
6. Click "🔄 Regenerate" on one platform
7. **Expected**:
   - ✅ Loading overlay appears on that specific platform
   - ✅ New content is generated
   - ✅ Toast shows success with credits remaining
   - ✅ Credit badge in navbar updates
   - ✅ 1 credit deducted from your balance

**Test Edge Cases**:
- ✅ Regenerate with 0 credits → Should redirect to pricing
- ✅ Rapid clicking → Button should be disabled during request
- ✅ Regenerate multiple platforms → Each should work independently

---

### 3. Real-Time Credit Display

**What to Test**: Credit badge in navigation bar updates in real-time

**Steps**:
1. Login to dashboard
2. **Look at the top navigation bar (right side)**
3. You should see a badge with: `⚡ X / Y credits`
4. Note the badge color
5. Generate content
6. **Expected**:
   - ✅ Badge updates within 5 seconds (auto-refresh)
   - ✅ Color changes based on remaining credits:
     - 🟢 Green: >20% remaining
     - 🟡 Amber: 10-20% remaining  
     - 🔴 Red: 0 credits
   - ✅ Clicking badge → Redirects to pricing page
   - ✅ Hover shows tooltip

---

### 4. Central Configuration (No Hardcoded Values)

**What to Test**: App name and settings come from config file

**Steps**:
1. Search entire codebase for "Repurposely AI" (hardcoded)
2. **Expected**: Should ONLY appear in:
   - ✅ `lib/config/app.ts` (central config)
   - ✅ Documentation files
   - ✅ NOT in any component files

**To Verify**:
1. Open `lib/config/app.ts`
2. Change `APP_CONFIG.name` to "Test App"
3. Restart dev server
4. **Expected**: All pages show "Test App" instead
5. Change it back to "Repurposely AI"

---

### 5. Professional Error Handling

**What to Test**: Meaningful error messages for all failure scenarios

**Steps to Test Each Error Type**:

**A. Invalid Content**:
1. Try to generate with content < 50 characters
2. **Expected**: Toast warning with minimum length message

**B. Zero Credits**:
1. Use all your credits
2. Try to generate again
3. **Expected**: 
   - Toast error: "No credits remaining"
   - Auto-redirect to pricing page after 2 seconds

**C. Network Error**:
1. Turn off internet
2. Try to generate
3. **Expected**: Toast error with network message

**D. OpenAI Timeout**:
1. Generate with very long content
2. If timeout occurs
3. **Expected**: Toast error: "Request timeout. Please try again with shorter content."

---

### 6. Brand Profile Integration

**What to Test**: Brand voice settings are applied to generated content

**Steps**:
1. Go to Settings page
2. Set Brand Voice:
   - Tone: "Casual"
   - Niche: "Fitness"
   - Audience: "Gen Z"
   - Style Notes: "Use emojis and short sentences"
3. Click "Save Brand Profile"
4. **Expected**: Toast success message
5. Go back to Dashboard
6. Generate content
7. **Expected**: Generated content should reflect your brand settings

---

### 7. Password Change & Account Security

**What to Test**: Secure password change with re-authentication

**Steps**:
1. Go to Settings page
2. Scroll to "Change Password" section
3. Fill in:
   - Current Password: (your actual password)
   - New Password: (at least 6 chars)
   - Confirm Password: (same as new)
4. Click "Change Password"
5. **Expected**:
   - ✅ Toast success: "Password changed successfully!"
   - ✅ Form fields cleared
   - ✅ You remain logged in

**Test Error Cases**:
- Wrong current password → Toast error
- Passwords don't match → Toast warning
- New password too short → Toast warning

---

### 8. Generation History Search & Filter

**What to Test**: Search and filter history by keyword and platform

**Steps**:
1. Generate content for multiple platforms (at least 3 times)
2. Go to History page
3. **Test Search**:
   - Enter a keyword from one of your generations
   - **Expected**: Only matching generations appear
   - Clear search
   - **Expected**: All generations appear again

4. **Test Filter**:
   - Select "LinkedIn" from platform filter
   - **Expected**: Only generations with LinkedIn content appear
   - Select "All Platforms"
   - **Expected**: All generations appear again

5. **Test Copy**:
   - Expand a history item
   - Click copy button
   - **Expected**: Toast success message

---

### 9. Account Page Information

**What to Test**: Accurate subscription and account details

**Steps**:
1. Go to Account page
2. **Verify Display**:
   - ✅ Your email address
   - ✅ User ID
   - ✅ Current plan name (Free/Pro/Premium)
   - ✅ Credits remaining (X / Y)
   - ✅ Progress bar for credits
   - ✅ Subscription status
   - ✅ Plan features listed

3. **Test Upgrade**:
   - Click "Upgrade Plan" (if on Free)
   - **Expected**: Redirects to pricing page

---

### 10. Pricing Page & Stripe Integration

**What to Test**: Stripe checkout flow works correctly

**Steps**:
1. Go to Pricing page
2. **Verify Display**:
   - ✅ 3 plans displayed (Free, Pro, Premium)
   - ✅ Current plan highlighted
   - ✅ Prices shown correctly ($0, $19, $49)
   - ✅ Features listed per plan

3. **Test Checkout** (use Stripe test mode):
   - Click "Select Plan" on Pro or Premium
   - **Expected**: Redirects to Stripe checkout
   - Use test card: `4242 4242 4242 4242`
   - **Expected**: Payment succeeds, redirects back

---

### 11. AI Tools Page (Coming Soon)

**What to Test**: Placeholder page with proper messaging

**Steps**:
1. Click "AI Tools" in sidebar
2. **Expected**:
   - ✅ "Coming Soon" banner
   - ✅ 6 upcoming tools listed
   - ✅ "Notify Me" buttons (disabled)
   - ✅ Newsletter signup section
   - ✅ Professional design

---

### 12. Navigation & Links

**What to Test**: All navigation elements work correctly

**Steps**:
1. **Test Logo**:
   - Click logo in navbar
   - **Expected**: Redirects to appropriate page (dashboard if logged in, home if not)

2. **Test Sidebar**:
   - Click each sidebar item
   - **Expected**: Active state highlights correctly
   - ✅ Generate → Dashboard
   - ✅ History → History page
   - ✅ AI Tools → AI Tools page (with "Soon" badge)
   - ✅ Account → Account page
   - ✅ Settings → Settings page
   - ✅ Pricing → Pricing page

3. **Test Cursor Pointers**:
   - Hover over all buttons
   - **Expected**: Cursor changes to pointer
   - Hover over all links
   - **Expected**: Cursor changes to pointer

---

### 13. Mobile Responsiveness

**What to Test**: Application works on mobile devices

**Steps**:
1. Open Chrome DevTools
2. Toggle device toolbar (Ctrl+Shift+M / Cmd+Shift+M)
3. Select "iPhone 12 Pro" or similar
4. **Test**:
   - ✅ Navigation is accessible
   - ✅ Sidebar hidden on mobile
   - ✅ Content input is usable
   - ✅ Platform selector works
   - ✅ Generated content displays correctly
   - ✅ Buttons are touch-friendly
   - ✅ Forms are usable

---

## 🎯 CRITICAL SUCCESS CRITERIA

### All of these MUST work:

1. ✅ **Zero hardcoded "Repurposely AI" text** (except in config)
2. ✅ **Toast notifications** appear for all user actions
3. ✅ **Regenerate button** appears on each generated platform card
4. ✅ **Credits deduct by 1** after each generation/regeneration
5. ✅ **Credit badge** updates in real-time (within 5 seconds)
6. ✅ **Zero credits** prevents generation and redirects to pricing
7. ✅ **Brand profile** affects generated content
8. ✅ **History search** filters results correctly
9. ✅ **All navigation links** work correctly
10. ✅ **Cursor is pointer** on all clickable elements

---

## 🐛 COMMON ISSUES & FIXES

### Issue: Toast notifications not showing

**Fix**: 
- Ensure `ToastProvider` wraps your app in `app/layout.tsx`
- Check browser console for errors

### Issue: Credits not updating

**Fix**:
- Wait 5 seconds for auto-refresh
- Manually refresh the page
- Check Firestore for `subscriptions` collection

### Issue: Regenerate button not appearing

**Fix**:
- Ensure you generated content first
- Check that `onRegenerate` prop is passed to `GeneratedContent`

### Issue: "Cannot find module '@/lib/config/app'"

**Fix**:
- Restart dev server: `npm run dev`
- Check that file exists at `lib/config/app.ts`

---

## 📊 PERFORMANCE EXPECTATIONS

- **Page Load**: < 2 seconds
- **Content Generation**: 5-15 seconds (depending on content length)
- **Credit Update**: Within 5 seconds
- **Toast Duration**: 3 seconds
- **Regeneration**: 5-15 seconds

---

## ✅ FINAL CHECKLIST

Before considering testing complete, ensure:

- [ ] All 13 feature tests passed
- [ ] No console errors
- [ ] Toast notifications work for all actions
- [ ] Regeneration deducts credits correctly
- [ ] Credit badge updates in real-time
- [ ] All navigation links work
- [ ] Cursor pointers on all clickable elements
- [ ] Mobile responsive design works
- [ ] Brand profile affects generation
- [ ] History search/filter works
- [ ] No hardcoded app name (except config)
- [ ] Professional error messages appear
- [ ] Loading states show during async operations

---

## 📝 NOTES

- All features use **production-grade patterns**
- Error handling is **comprehensive**
- User feedback is **immediate and clear**
- Credit system is **secure and server-side**
- Configuration is **centralized and maintainable**

---

## 🎉 SUCCESS!

If all tests pass, your application is **production-ready** with:
- ✅ Professional UX
- ✅ Secure credit system
- ✅ Real-time updates
- ✅ Comprehensive error handling
- ✅ Scalable architecture

**Congratulations! You now have a premium SaaS application.**

---

*Last Updated: February 11, 2026*
