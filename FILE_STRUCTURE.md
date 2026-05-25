# 📁 Complete File Structure - Repurposely AI

Visual guide to understand where everything is located.

---

## 📂 Root Directory

```
Repurposely AI/
│
├── 📄 package.json                 # Dependencies and scripts
├── 📄 next.config.ts              # Next.js configuration
├── 📄 tsconfig.json               # TypeScript configuration
├── 📄 tailwind.config.ts          # Tailwind CSS configuration
├── 📄 postcss.config.mjs          # PostCSS configuration
├── 📄 .gitignore                  # Git ignore rules
├── 📄 .env.local.example          # Environment variables template
│
├── 📚 Documentation
│   ├── 📄 README.md               # Main documentation
│   ├── 📄 SETUP_GUIDE.md          # Setup instructions
│   ├── 📄 API_INTEGRATION.md      # API integration guide
│   ├── 📄 DEPLOYMENT.md           # Deployment guide
│   ├── 📄 PROJECT_OVERVIEW.md     # Architecture overview
│   ├── 📄 QUICK_REFERENCE.md      # Quick command reference
│   ├── 📄 PROJECT_COMPLETE.md     # Completion summary
│   └── 📄 FILE_STRUCTURE.md       # This file
│
├── 📁 app/                        # Next.js App Router
│   ├── 📄 layout.tsx              # Root layout (metadata, fonts)
│   ├── 📄 page.tsx                # Landing page
│   ├── 📄 globals.css             # Global styles
│   │
│   ├── 📁 api/                    # API Routes
│   │   └── 📁 generate/
│   │       └── 📄 route.ts        # Content generation endpoint
│   │
│   ├── 📁 auth/                   # Authentication pages
│   │   ├── 📁 login/
│   │   │   └── 📄 page.tsx        # Login page
│   │   └── 📁 register/
│   │       └── 📄 page.tsx        # Register page
│   │
│   └── 📁 dashboard/              # Protected dashboard
│       ├── 📄 layout.tsx          # Dashboard layout (with nav)
│       └── 📄 page.tsx            # Main dashboard page
│
├── 📁 components/                 # React components
│   ├── 📄 DashboardNav.tsx        # Navigation bar
│   ├── 📄 ContentInput.tsx        # Content input form
│   ├── 📄 PlatformSelector.tsx    # Platform selection UI
│   ├── 📄 GeneratedContent.tsx    # Generated content display
│   └── 📄 GenerationHistory.tsx   # History viewer
│
├── 📁 contexts/                   # React contexts
│   └── 📄 AuthContext.tsx         # Authentication state
│
├── 📁 hooks/                      # Custom React hooks
│   └── 📄 useProtectedRoute.ts    # Protected route logic
│
├── 📁 lib/                        # Core business logic
│   ├── 📁 firebase/               # Firebase integration
│   │   ├── 📄 config.ts           # Firebase initialization
│   │   ├── 📄 auth.ts             # Auth functions
│   │   └── 📄 firestore.ts        # Firestore functions
│   │
│   ├── 📁 ai/                     # AI integration
│   │   └── 📄 openai.ts           # OpenAI functions
│   │
│   └── 📁 types/                  # TypeScript types
│       └── 📄 index.ts            # Type definitions
│
└── 📁 node_modules/               # Dependencies (auto-generated)
```

---

## 📄 File Responsibilities

### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | NPM dependencies, scripts, project metadata |
| `next.config.ts` | Next.js settings (React Strict Mode, etc.) |
| `tsconfig.json` | TypeScript compiler options |
| `tailwind.config.ts` | Design system (colors, fonts, animations) |
| `postcss.config.mjs` | CSS processing (Tailwind, Autoprefixer) |
| `.gitignore` | Files to ignore in Git |
| `.env.local.example` | Template for environment variables |

### App Directory (`app/`)

#### Root Files
| File | Purpose | Route |
|------|---------|-------|
| `layout.tsx` | Root layout, metadata, fonts | All pages |
| `page.tsx` | Landing page (marketing) | `/` |
| `globals.css` | Global styles, Tailwind imports | All pages |

#### API Routes (`app/api/`)
| File | Purpose | Endpoint |
|------|---------|----------|
| `api/generate/route.ts` | AI content generation | `POST /api/generate` |

#### Auth Pages (`app/auth/`)
| File | Purpose | Route |
|------|---------|-------|
| `auth/login/page.tsx` | Login page | `/auth/login` |
| `auth/register/page.tsx` | Registration page | `/auth/register` |

#### Dashboard (`app/dashboard/`)
| File | Purpose | Route |
|------|---------|-------|
| `dashboard/layout.tsx` | Protected layout with nav | `/dashboard/*` |
| `dashboard/page.tsx` | Main app interface | `/dashboard` |

### Components (`components/`)

| Component | Purpose | Used In |
|-----------|---------|---------|
| `DashboardNav.tsx` | Top navigation bar with logout | Dashboard layout |
| `ContentInput.tsx` | Textarea for original content | Dashboard page |
| `PlatformSelector.tsx` | Platform checkbox list | Dashboard page |
| `GeneratedContent.tsx` | Display AI-generated content | Dashboard page |
| `GenerationHistory.tsx` | User's generation history | Dashboard page |

### Contexts (`contexts/`)

| Context | Purpose | Provides |
|---------|---------|----------|
| `AuthContext.tsx` | Global auth state | `user`, `loading` |

### Hooks (`hooks/`)

| Hook | Purpose | Returns |
|------|---------|---------|
| `useProtectedRoute.ts` | Route protection logic | `user`, `loading` |

### Library (`lib/`)

#### Firebase (`lib/firebase/`)
| File | Purpose | Exports |
|------|---------|---------|
| `config.ts` | Firebase initialization | `app`, `auth`, `db` |
| `auth.ts` | Auth functions | `registerUser`, `loginUser`, `logoutUser`, `subscribeToAuthChanges` |
| `firestore.ts` | Database functions | `saveGeneration`, `getUserGenerations` |

#### AI (`lib/ai/`)
| File | Purpose | Exports |
|------|---------|---------|
| `openai.ts` | OpenAI integration | `generateContent` |

#### Types (`lib/types/`)
| File | Purpose | Exports |
|------|---------|---------|
| `index.ts` | TypeScript types | `User`, `Platform`, `PLATFORMS`, `Generation` |

---

## 🔄 Data Flow Diagram

```
┌─────────────┐
│   Browser   │
└──────┬──────┘
       │
       ├─────────────────┐
       │                 │
       ▼                 ▼
┌─────────────┐   ┌─────────────┐
│  Landing    │   │    Auth     │
│    Page     │   │   Pages     │
│  (public)   │   │  (public)   │
└─────────────┘   └──────┬──────┘
                         │
                         ▼
                  ┌─────────────┐
                  │   Firebase  │
                  │    Auth     │
                  └──────┬──────┘
                         │
                         ▼
                  ┌─────────────┐
                  │  Dashboard  │
                  │ (protected) │
                  └──────┬──────┘
                         │
       ┌─────────────────┼─────────────────┐
       │                 │                 │
       ▼                 ▼                 ▼
┌─────────────┐   ┌─────────────┐   ┌─────────────┐
│  Content    │   │   API       │   │  Firestore  │
│   Input     │   │  Generate   │   │   History   │
└──────┬──────┘   └──────┬──────┘   └──────┬──────┘
       │                 │                 │
       │                 ▼                 │
       │          ┌─────────────┐         │
       │          │   OpenAI    │         │
       │          │     API     │         │
       │          └──────┬──────┘         │
       │                 │                 │
       └────────────────►├◄────────────────┘
                         │
                         ▼
                  ┌─────────────┐
                  │  Generated  │
                  │   Content   │
                  └─────────────┘
```

---

## 🎨 Component Hierarchy

```
App
├── RootLayout
│   ├── Landing Page (/)
│   │   └── Marketing content
│   │
│   ├── Auth Pages (/auth/*)
│   │   ├── Login Page
│   │   └── Register Page
│   │
│   └── Dashboard Layout (/dashboard)
│       ├── AuthProvider (context)
│       │   ├── DashboardNav
│       │   │   └── Logout button
│       │   │
│       │   └── Dashboard Page
│       │       ├── ContentInput
│       │       ├── PlatformSelector
│       │       ├── GeneratedContent
│       │       └── GenerationHistory
```

---

## 🗺️ Route Map

### Public Routes
```
/                   → Landing page (marketing)
/auth/login         → Login page
/auth/register      → Registration page
```

### Protected Routes
```
/dashboard          → Main application (requires auth)
```

### API Routes
```
POST /api/generate  → AI content generation
```

---

## 💾 Data Storage

### Firestore Collections

```
firestore/
└── generations/
    ├── {generationId_1}
    │   ├── userId: "abc123"
    │   ├── originalContent: "..."
    │   ├── platforms: ["instagram", "linkedin"]
    │   ├── generatedContent: [...]
    │   └── createdAt: Timestamp
    │
    ├── {generationId_2}
    │   └── ...
    │
    └── {generationId_N}
        └── ...
```

### Firebase Authentication

```
Firebase Auth Users/
├── User 1 (uid: "abc123")
│   ├── email: "user@example.com"
│   └── passwordHash: "..."
│
└── User 2 (uid: "def456")
    └── ...
```

---

## 🔐 Environment Variables

### Location: `.env.local` (create from `.env.local.example`)

```env
# Firebase Configuration (from Firebase Console)
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...

# OpenAI API Key (from platform.openai.com)
OPENAI_API_KEY=...
```

---

## 📦 Dependencies

### Production Dependencies
```json
{
  "next": "^16.1.6",           // Framework
  "react": "^19.2.4",          // UI library
  "react-dom": "^19.2.4",      // React DOM
  "typescript": "^5.9.3",      // Type safety
  "tailwindcss": "^4.1.18",    // Styling
  "firebase": "^12.9.0",       // Auth & DB
  "openai": "^6.21.0",         // AI integration
  "framer-motion": "^12.34.0", // Animations
  "autoprefixer": "^10.4.24",  // CSS processing
  "postcss": "^8.5.6"          // CSS processing
}
```

### Dev Dependencies
```json
{
  "@types/node": "^25.2.3",
  "@types/react": "^19.2.14",
  "@types/react-dom": "^19.2.3"
}
```

---

## 🛠️ Build Output

### Development (`npm run dev`)
```
.next/
├── cache/                    # Build cache
├── server/                   # Server components
└── static/                   # Static assets
```

### Production (`npm run build`)
```
.next/
├── cache/
├── server/
├── static/
└── standalone/               # Self-contained build
```

---

## 📊 File Sizes (Approximate)

| File Type | Count | Total Size |
|-----------|-------|------------|
| TypeScript/TSX | 22 | ~20 KB |
| CSS | 1 | ~2 KB |
| Config files | 5 | ~2 KB |
| Documentation | 8 | ~150 KB |
| node_modules | ~2000 | ~500 MB |

**Total Source Code**: ~24 KB (excluding node_modules)

---

## 🔍 Finding Files Quickly

### By Feature

**Authentication**:
- `app/auth/login/page.tsx`
- `app/auth/register/page.tsx`
- `lib/firebase/auth.ts`
- `contexts/AuthContext.tsx`

**Content Generation**:
- `app/dashboard/page.tsx`
- `app/api/generate/route.ts`
- `lib/ai/openai.ts`
- `components/ContentInput.tsx`
- `components/PlatformSelector.tsx`
- `components/GeneratedContent.tsx`

**History**:
- `lib/firebase/firestore.ts`
- `components/GenerationHistory.tsx`

**Styling**:
- `app/globals.css`
- `tailwind.config.ts`

**Types**:
- `lib/types/index.ts`

---

## 🎯 Key Files to Customize

### Branding
- `app/layout.tsx` (metadata, title)
- `tailwind.config.ts` (colors, fonts)
- `app/page.tsx` (landing page content)

### Features
- `lib/types/index.ts` (add platforms)
- `lib/ai/openai.ts` (add prompts)
- `app/dashboard/page.tsx` (modify UI)

### Configuration
- `.env.local` (API keys)
- `next.config.ts` (Next.js settings)

---

## 📚 Documentation Map

| Document | Purpose | When to Use |
|----------|---------|-------------|
| README.md | Quick start | First time setup |
| SETUP_GUIDE.md | Detailed setup | Step-by-step configuration |
| API_INTEGRATION.md | API details | Understanding integrations |
| DEPLOYMENT.md | Deployment | Going to production |
| PROJECT_OVERVIEW.md | Architecture | Understanding structure |
| QUICK_REFERENCE.md | Commands | Daily development |
| PROJECT_COMPLETE.md | Summary | Final checklist |
| FILE_STRUCTURE.md | This file | Finding files |

---

## 🚀 Next Steps

1. **Read**: Start with `README.md`
2. **Setup**: Follow `SETUP_GUIDE.md`
3. **Code**: Explore files in this structure
4. **Deploy**: Use `DEPLOYMENT.md`
5. **Reference**: Keep `QUICK_REFERENCE.md` handy

---

**Pro Tip**: Bookmark this file! It's your map to the entire codebase.

---

*Last updated: February 11, 2026*
