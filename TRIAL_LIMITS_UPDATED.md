# ✅ TRIAL LIMITS UPDATED

## 🎯 NEW TRIAL USER LIMITS

I've updated the trial system to match your requirements:

### Trial Users Get:
- ✅ **2 content generations** (not 10)
- ✅ **2 images total** (1 image per generation)
- ✅ **1 platform per generation** can have an image

### How It Works:

#### Generation 1:
- User generates content for: Instagram + LinkedIn + Twitter
- User clicks "Generate Image" on **Instagram** ✅
- Instagram gets an image
- **LinkedIn and Twitter: No image allowed** (1 per generation limit)

#### Generation 2:
- User generates NEW content for: Instagram + LinkedIn
- User clicks "Generate Image" on **LinkedIn** ✅
- LinkedIn gets an image
- Instagram: No image allowed (already used 1 in this generation)

#### Generation 3:
- User out of credits → Must upgrade! 💎

---

## 🔐 ENFORCEMENT

### Time-Based Detection:
- If user tries to generate 2+ images within 2 minutes → Blocked
- Message: "You can only generate 1 image per content generation"

### Total Limit:
- Trial users: Maximum 2 images total
- After 2 images → Must upgrade

### Paid Users:
- ✅ Unlimited images
- ✅ All platforms at once
- ✅ Regenerate anytime

---

## 📊 COMPARISON

| Feature | Trial Users | Paid Users |
|---------|------------|------------|
| Content Generations | 2 | Unlimited |
| Images Total | 2 | Unlimited |
| Images Per Generation | 1 platform only | All platforms |
| Regenerate Text | ❌ No | ✅ Yes |
| Regenerate Image | ❌ No | ✅ Yes |

---

## 💡 USER EXPERIENCE

### Trial User Journey:

**Step 1**: Register (FREE)
- Gets 2 credits automatically

**Step 2**: Generate content #1
- Select: Instagram + LinkedIn + Twitter
- Click "Generate Content" (1 credit used, 1 remaining)
- Content appears for all 3 platforms

**Step 3**: Generate image for ONE platform
- Click "Generate Image" on Instagram ✅
- Instagram gets image
- LinkedIn and Twitter: "Generate Image" button disabled or shows upgrade message

**Step 4**: Generate content #2
- Enter new content
- Select: LinkedIn + Twitter
- Click "Generate Content" (1 credit used, 0 remaining)
- Content appears for both platforms

**Step 5**: Generate image for ONE platform
- Click "Generate Image" on LinkedIn ✅
- LinkedIn gets image
- Twitter: Cannot generate (1 per generation limit)

**Step 6**: Out of credits
- Shows upgrade reminder
- Redirects to pricing page

---

## 🎉 BENEFITS OF THIS SYSTEM

### For You (Business):
- ✅ Users experience value (2 real generations)
- ✅ Clear upgrade path (limited images)
- ✅ Fair trial (not too restrictive)
- ✅ Conversion optimization (they'll want more)

### For Users:
- ✅ Can test the product properly
- ✅ See image generation quality
- ✅ Understand the value
- ✅ Natural desire to upgrade

---

## 🔧 TECHNICAL IMPLEMENTATION

### Checks Performed:

1. **Subscription Status**: Is user on trial?
2. **Total Generations**: Have they used 2+ generations?
3. **Total Images**: Have they generated 2+ images?
4. **Recent Images**: Did they generate an image in last 2 minutes? (same generation)

### If ALL Pass:
- ✅ Allow image generation

### If ANY Fails:
- ❌ Block with specific error message
- Show upgrade prompt

---

## 🐛 EDGE CASES HANDLED

### User tries to generate multiple images quickly:
- Time-based check (2 minute window)
- Only 1 image per generation session

### User refreshes page:
- Persisted in Firestore
- Limits still enforced

### User creates new account:
- Fresh 2 credits
- Fresh 2 image limit

### Paid user behavior:
- No limits at all
- Can generate unlimited images for all platforms

---

## ✅ FILES UPDATED

1. **`app/api/generate/route.ts`**
   - Changed credits from 10 → 2
   - Auto-creates trial subscriptions

2. **`app/api/generate-image/route.ts`**
   - Added time-based check (1 image per 2 minutes)
   - Updated total limit (2 images max)
   - Better error messages

3. **`services/geminiImageService.ts`**
   - Updated validation logic
   - Clear trial rules documented

4. **`app/api/init-subscription/route.ts`**
   - Creates subscriptions with 2 credits

---

## 🚀 RESTART REQUIRED

For these changes to work:

1. **Stop server**: `Ctrl + C`
2. **Start server**: `npm run dev`
3. **Test**: Try generating content and images

---

## 🎉 SUMMARY

✅ **Trial users**: 2 generations, 1 image per generation (2 total)
✅ **Paid users**: Unlimited everything
✅ **Time-based enforcement**: Prevents multiple images per session
✅ **Clear messaging**: Users know exactly what they get
✅ **Upgrade path**: Natural conversion to paid

**Status**: Ready after server restart! 🚀

---

**Remember**: You still need to fix the Firebase Admin key first (see previous message), then these limits will work perfectly!
