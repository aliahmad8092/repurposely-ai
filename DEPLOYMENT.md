# 🚀 Deployment Guide

Complete guide to deploying Repurposely AI to production on Vercel.

---

## Why Vercel?

- ✅ Built by Next.js creators (optimal performance)
- ✅ Zero-config deployments
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Generous free tier
- ✅ Built-in analytics
- ✅ Preview deployments for PRs

---

## Pre-Deployment Checklist

Before deploying, ensure:

- [ ] Code is pushed to GitHub/GitLab/Bitbucket
- [ ] Application works locally (`npm run dev`)
- [ ] All environment variables documented
- [ ] Firebase project created and configured
- [ ] OpenAI API key obtained and tested
- [ ] `.env.local` is in `.gitignore` (never commit secrets)

---

## Step 1: Prepare Your Repository

### Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Repurposely AI"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/yourusername/repurposely-ai.git

# Push
git push -u origin main
```

### Verify .gitignore

Ensure `.gitignore` includes:

```
.env
.env*.local
```

**NEVER commit**:
- `.env.local`
- API keys
- Secrets

---

## Step 2: Deploy to Vercel

### Option A: Vercel Dashboard (Recommended)

1. **Go to Vercel**
   - Navigate to [vercel.com](https://vercel.com)
   - Click **"Sign Up"** or **"Login"**
   - Authorize with GitHub

2. **Import Project**
   - Click **"Add New..."** > **"Project"**
   - Select your GitHub repository
   - Click **"Import"**

3. **Configure Project**
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

4. **Add Environment Variables**
   
   Click **"Environment Variables"** and add:

   ```
   Name: NEXT_PUBLIC_FIREBASE_API_KEY
   Value: AIzaSyC...
   ```

   Add all variables from your `.env.local`:

   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=...
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
   NEXT_PUBLIC_FIREBASE_APP_ID=...
   OPENAI_API_KEY=...
   ```

5. **Deploy**
   - Click **"Deploy"**
   - Wait 2-3 minutes
   - Get your production URL (e.g., `repurposely-ai.vercel.app`)

### Option B: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts
# - Link to existing project? No
# - Project name? repurposely-ai
# - Directory? ./
# - Override settings? No

# Deploy to production
vercel --prod
```

---

## Step 3: Configure Firebase for Production

### Update Authorized Domains

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Go to **Authentication** > **Settings** > **Authorized domains**
4. Click **"Add domain"**
5. Add your Vercel domain:
   ```
   repurposely-ai.vercel.app
   ```
6. Also add any custom domains you plan to use

### Verify Firestore Rules

Ensure your production rules are active:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /generations/{generationId} {
      allow read: if request.auth != null 
                  && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null 
                    && request.auth.uid == request.resource.data.userId;
      allow update, delete: if false;
    }
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

Click **"Publish"** if not already done.

---

## Step 4: Test Production Deployment

### Smoke Tests

1. **Landing Page**
   - Visit your Vercel URL
   - Verify page loads correctly
   - Check navigation links work
   - Test responsive design

2. **Authentication**
   - Click "Sign Up"
   - Create test account
   - Verify redirect to dashboard
   - Test logout
   - Test login with same credentials

3. **Content Generation**
   - Enter test content
   - Select platforms
   - Click "Generate"
   - Verify content generates
   - Test copy and download

4. **History**
   - Generate multiple items
   - Verify history populates
   - Test expand/collapse

### Check Browser Console

Open DevTools (F12) and verify:
- ✅ No console errors
- ✅ No 404s or failed requests
- ✅ Firebase initializes successfully
- ✅ API calls succeed

---

## Step 5: Configure Custom Domain (Optional)

### Add Custom Domain to Vercel

1. In Vercel Dashboard, go to your project
2. Click **"Settings"** > **"Domains"**
3. Click **"Add"**
4. Enter your domain (e.g., `repurposely.ai`)
5. Follow DNS configuration instructions

### Update Firebase

1. Go to Firebase Console
2. **Authentication** > **Settings** > **Authorized domains**
3. Add your custom domain
4. Click **"Save"**

### SSL Certificate

Vercel automatically provisions SSL certificates via Let's Encrypt.

**HTTPS is automatic** - no configuration needed!

---

## Step 6: Environment Variables Management

### Production vs Preview vs Development

Vercel supports three environment scopes:

- **Production**: Used for `vercel --prod` deploys
- **Preview**: Used for PR/branch deployments
- **Development**: Used for local `vercel dev`

### Best Practice

Set all environment variables for **Production** initially.

Later, add **Preview** environments for staging.

### Update Environment Variables

To update after deployment:

1. Vercel Dashboard > Project > **Settings** > **Environment Variables**
2. Find variable to update
3. Click **"Edit"**
4. Update value
5. Click **"Save"**
6. **Redeploy** project for changes to take effect

```bash
# Trigger redeploy
vercel --prod
```

---

## Step 7: Monitoring & Analytics

### Vercel Analytics (Built-in)

1. Go to your project in Vercel
2. Click **"Analytics"** tab
3. View:
   - Page views
   - Unique visitors
   - Top pages
   - Performance metrics

### Enable Web Vitals

In Vercel Dashboard:
1. **Settings** > **Analytics**
2. Enable **"Web Vitals"**
3. View Core Web Vitals:
   - LCP (Largest Contentful Paint)
   - FID (First Input Delay)
   - CLS (Cumulative Layout Shift)

### Firebase Monitoring

Monitor in Firebase Console:
- **Authentication**: Daily active users
- **Firestore**: Read/write operations
- **Performance**: Query latency

### OpenAI Monitoring

Monitor at [platform.openai.com/usage](https://platform.openai.com/usage):
- Daily token usage
- Costs
- Rate limits

---

## Step 8: Set Up Alerts

### Vercel Alerts

Configure in **Settings** > **Integrations**:
- **Deployment failures**
- **Build errors**
- **Bandwidth alerts**

### Firebase Alerts

Set up in Firebase Console > **Alerts**:
- Authentication quota alerts
- Firestore quota alerts
- Billing alerts

### OpenAI Alerts

Set up at [platform.openai.com/account/billing](https://platform.openai.com/account/billing):
- **Hard limit**: e.g., $50/month (stops API if exceeded)
- **Soft limit**: e.g., $30/month (email notification)

---

## Step 9: Performance Optimization

### Vercel Performance Best Practices

✅ Already implemented:
- Next.js App Router (optimal performance)
- Automatic code splitting
- Image optimization with Next.js
- Static generation where possible

🔄 Future enhancements:
- ISR (Incremental Static Regeneration)
- Edge functions for API routes
- CDN caching strategies

### Lighthouse Scores Target

Run Lighthouse audit:

```bash
npm install -g lighthouse
lighthouse https://your-app.vercel.app
```

**Target Scores**:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+

---

## Step 10: Continuous Deployment

### Automatic Deployments

Vercel automatically deploys:
- **Production**: Pushes to `main` branch
- **Preview**: Pushes to other branches
- **PR Previews**: Pull requests

### Deployment Workflow

```
git add .
git commit -m "Add new feature"
git push origin main
```

Vercel automatically:
1. Detects push
2. Runs build
3. Deploys to production
4. Notifies you (email/Slack)

### Preview Deployments

For testing before production:

```bash
# Create feature branch
git checkout -b feature/new-platform

# Make changes
git add .
git commit -m "Add TikTok platform support"
git push origin feature/new-platform

# Create PR on GitHub
# Vercel creates preview deployment with unique URL
```

---

## Common Issues & Solutions

### Issue: "Module not found" in production

**Cause**: Dependency not in `package.json`

**Solution**:
```bash
# Verify all dependencies
npm install
npm run build

# If build succeeds locally, push package.json
git add package.json
git commit -m "Update dependencies"
git push
```

### Issue: Environment variables not working

**Cause**: Variables not set in Vercel or wrong scope

**Solution**:
1. Check Vercel Dashboard > Settings > Environment Variables
2. Verify all variables are set for **Production**
3. Redeploy: `vercel --prod`

### Issue: "Firebase: Error (auth/unauthorized-domain)"

**Cause**: Domain not authorized in Firebase

**Solution**:
1. Firebase Console > Authentication > Settings
2. Add domain to **Authorized domains**
3. Wait 1-2 minutes for propagation

### Issue: OpenAI API calls failing in production

**Cause**: API key not set or incorrect

**Solution**:
1. Verify `OPENAI_API_KEY` in Vercel environment variables
2. Ensure no extra spaces or quotes
3. Test key at platform.openai.com
4. Redeploy after fixing

### Issue: Slow cold starts

**Cause**: Serverless functions cold start (normal)

**Solution**:
- First request after inactivity: 2-3 seconds (normal)
- Subsequent requests: <500ms
- Upgrade to Vercel Pro for faster cold starts
- Consider edge functions for critical paths

---

## Production Checklist

Before announcing launch:

### Functionality
- [ ] All pages load correctly
- [ ] Authentication works (signup, login, logout)
- [ ] Content generation succeeds
- [ ] History loads and displays
- [ ] Copy/download functions work
- [ ] Mobile responsive

### Security
- [ ] No API keys in client-side code
- [ ] Firestore rules published and tested
- [ ] Firebase domains authorized
- [ ] HTTPS enabled (automatic)
- [ ] Environment variables secured

### Performance
- [ ] Lighthouse score >90
- [ ] Images optimized
- [ ] No console errors
- [ ] Fast page loads (<3s)

### Monitoring
- [ ] Vercel analytics enabled
- [ ] Firebase monitoring configured
- [ ] OpenAI usage tracking active
- [ ] Billing alerts configured
- [ ] Error tracking set up

### Documentation
- [ ] README.md complete
- [ ] SETUP_GUIDE.md accurate
- [ ] API_INTEGRATION.md current
- [ ] DEPLOYMENT.md reviewed

---

## Rollback Strategy

If issues arise in production:

### Instant Rollback

1. Go to Vercel Dashboard
2. Click **"Deployments"**
3. Find previous working deployment
4. Click **"..."** > **"Promote to Production"**

### Or via CLI

```bash
vercel rollback
```

---

## Scaling Considerations

### When to Scale

Monitor these metrics:
- **Concurrent users**: >1,000
- **Firestore operations**: Approaching quota
- **OpenAI costs**: >$500/month
- **Vercel bandwidth**: Approaching limit

### Scaling Options

**Vercel**:
- Free: Hobby projects
- Pro ($20/mo): Professional sites
- Enterprise: High-traffic apps

**Firebase**:
- Spark (Free): Development/small apps
- Blaze (Pay-as-you-go): Production apps

**OpenAI**:
- Rate limit increases by usage tier
- Custom pricing for high volume

---

## Post-Launch

### Week 1
- Monitor error rates daily
- Check user feedback
- Watch costs closely
- Fix critical bugs immediately

### Month 1
- Analyze user behavior
- Optimize bottlenecks
- Add requested features
- Review and adjust costs

### Ongoing
- Update dependencies monthly
- Review security quarterly
- Optimize performance continuously
- Monitor and improve UX

---

## 🎉 Congratulations!

Your production-ready AI SaaS is now live!

**Next Steps**:
1. Share with early users
2. Gather feedback
3. Iterate based on data
4. Scale thoughtfully

**Need Help?** Refer to:
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)

---

Built with ❤️ for creators who deserve better tools.
