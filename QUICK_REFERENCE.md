# ⚡ Quick Reference - Repurposely AI

**Fast access to common commands and configurations**

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Create environment file
cp .env.local.example .env.local

# Edit environment variables
# (Add your Firebase and OpenAI keys)

# Start development server
npm run dev
```

Open: [http://localhost:3000](http://localhost:3000)

---

## 📝 Common Commands

### Development

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Type check
npx tsc --noEmit

# Lint
npm run lint
```

### Git

```bash
# Initial setup
git init
git add .
git commit -m "Initial commit"
git remote add origin <url>
git push -u origin main

# Daily workflow
git add .
git commit -m "Description"
git push
```

### Deployment

```bash
# Deploy to Vercel
vercel

# Deploy to production
vercel --prod

# Rollback
vercel rollback
```

---

## 🔑 Environment Variables

```env
# Firebase (get from Firebase Console)
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# OpenAI (get from platform.openai.com)
OPENAI_API_KEY=
```

---

## 🔗 Important Links

### Firebase
- Console: https://console.firebase.google.com
- Documentation: https://firebase.google.com/docs

### OpenAI
- Dashboard: https://platform.openai.com
- API Keys: https://platform.openai.com/api-keys
- Usage: https://platform.openai.com/usage
- Billing: https://platform.openai.com/account/billing

### Vercel
- Dashboard: https://vercel.com/dashboard
- Documentation: https://vercel.com/docs

### Project URLs (after deployment)
- Production: https://your-app.vercel.app
- Landing: /
- Login: /auth/login
- Register: /auth/register
- Dashboard: /dashboard

---

## 🗂️ Project Structure

```
app/
├── api/generate/       # AI API endpoint
├── auth/              # Login & Register
├── dashboard/         # Main app
└── page.tsx           # Landing page

components/            # React components
contexts/              # State management
hooks/                 # Custom hooks
lib/                   # Core logic
├── firebase/          # Auth & DB
├── ai/                # OpenAI
└── types/             # TypeScript
```

---

## 🎨 Tailwind Classes

### Buttons
```tsx
className="btn-primary"      // Primary button
className="btn-secondary"    // Secondary button
```

### Inputs
```tsx
className="input-field"      // Text input
```

### Cards
```tsx
className="card"             // Basic card
className="card-hover"       // Interactive card
```

### Colors
```tsx
text-primary-600            // Primary text
bg-primary-50              // Primary background
border-primary-500         // Primary border
```

---

## 🔧 Key Files to Edit

### Adding a new platform

1. `lib/types/index.ts` - Add to PLATFORMS array
2. `lib/ai/openai.ts` - Add platform prompt

### Changing UI colors

1. `tailwind.config.ts` - Update color palette

### Modifying database schema

1. `lib/firebase/firestore.ts` - Update types & functions
2. Firebase Console - Update security rules

### Adding API endpoint

1. Create `app/api/[name]/route.ts`
2. Export GET/POST/etc functions

---

## 🐛 Troubleshooting

### Firebase auth not working
```bash
# Check environment variables
cat .env.local

# Verify Firebase Console settings
# Authentication > Sign-in method > Email/Password enabled
```

### OpenAI API fails
```bash
# Test API key
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer $OPENAI_API_KEY"

# Check billing at platform.openai.com/account/billing
```

### Build fails
```bash
# Clean install
rm -rf node_modules .next
npm install
npm run build
```

### Firestore permission denied
```bash
# Check rules in Firebase Console
# Verify userId matches auth.uid
```

---

## 📊 Useful Snippets

### Check if user is authenticated
```tsx
import { useAuth } from '@/contexts/AuthContext';

const { user, loading } = useAuth();

if (loading) return <LoadingSpinner />;
if (!user) return <LoginPrompt />;
```

### Protected API route (future)
```tsx
// app/api/example/route.ts
export async function POST(request: Request) {
  const userId = request.headers.get('x-user-id');
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  // ... rest of logic
}
```

### Add new Firestore collection
```typescript
import { collection, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

await addDoc(collection(db, 'collectionName'), {
  field1: 'value1',
  field2: 'value2',
  createdAt: serverTimestamp(),
});
```

---

## 🧪 Test Checklist

```
Landing Page
├── [ ] Loads without errors
├── [ ] Navigation works
├── [ ] Responsive design
└── [ ] CTA buttons functional

Authentication
├── [ ] Register new user
├── [ ] Login existing user
├── [ ] Logout functionality
└── [ ] Protected routes redirect

Dashboard
├── [ ] Content input works
├── [ ] Platform selection works
├── [ ] Generation succeeds
├── [ ] Copy/download works
└── [ ] History displays

Production
├── [ ] Environment variables set
├── [ ] Firebase domains authorized
├── [ ] OpenAI API working
├── [ ] No console errors
└── [ ] Lighthouse score >90
```

---

## 💡 Pro Tips

1. **Development**: Use `.env.local` for secrets (never commit)
2. **Firebase**: Test mode for dev, production rules for prod
3. **OpenAI**: Set spending limits to avoid surprises
4. **Vercel**: Preview deployments for testing
5. **Performance**: Use React DevTools Profiler
6. **Debugging**: Check browser console first
7. **Git**: Commit often, push daily
8. **Documentation**: Update as you build

---

## 🆘 Emergency Contacts

**Firebase Issues**:
- Status: https://status.firebase.google.com
- Support: https://firebase.google.com/support

**OpenAI Issues**:
- Status: https://status.openai.com
- Support: https://help.openai.com

**Vercel Issues**:
- Status: https://vercel-status.com
- Support: https://vercel.com/support

---

## 📱 Mobile Testing

```bash
# Get local IP
ipconfig

# Access from phone
http://192.168.1.xxx:3000

# Or use ngrok
npx ngrok http 3000
```

---

## 🔒 Security Checklist

- [ ] `.env.local` in `.gitignore`
- [ ] No API keys in code
- [ ] Firebase rules published
- [ ] HTTPS enabled (Vercel automatic)
- [ ] Input validation client + server
- [ ] Error messages don't expose secrets

---

## 📈 Performance Quick Wins

```bash
# Analyze bundle size
npm run build

# Check page size
npx @next/bundle-analyzer

# Lighthouse audit
npx lighthouse http://localhost:3000
```

---

## ⌨️ Keyboard Shortcuts

**VS Code**:
- `Ctrl+P`: Quick file open
- `Ctrl+Shift+F`: Search in files
- `Ctrl+D`: Select next occurrence
- `Alt+Up/Down`: Move line up/down
- `Ctrl+/`: Toggle comment

**Chrome DevTools**:
- `F12`: Open DevTools
- `Ctrl+Shift+C`: Inspect element
- `Ctrl+Shift+M`: Toggle device toolbar
- `Ctrl+Shift+J`: Console
- `Ctrl+Shift+P`: Command palette

---

## 🎯 Feature Flags (Future)

```typescript
const features = {
  newPlatforms: process.env.NEXT_PUBLIC_FEATURE_NEW_PLATFORMS === 'true',
  analytics: process.env.NEXT_PUBLIC_FEATURE_ANALYTICS === 'true',
};

if (features.newPlatforms) {
  // Show new platforms
}
```

---

**Keep this file handy!** 📌

Print it, bookmark it, or keep it open while developing.

---

*Last updated: February 2026*
