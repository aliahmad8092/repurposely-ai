# 🔌 API Integration Guide

Complete guide to understanding and configuring all external APIs used in Repurposely AI.

---

## Table of Contents

1. [Firebase Integration](#firebase-integration)
2. [OpenAI Integration](#openai-integration)
3. [API Security](#api-security)
4. [Rate Limits & Costs](#rate-limits--costs)
5. [Error Handling](#error-handling)

---

## 🔥 Firebase Integration

### What Firebase Services We Use

1. **Firebase Authentication** - User signup, login, session management
2. **Cloud Firestore** - NoSQL database for storing generations

### Why Firebase?

- ✅ Production-ready authentication out of the box
- ✅ Real-time database with offline support
- ✅ Generous free tier (50K reads/day, 20K writes/day)
- ✅ Automatic scaling
- ✅ Strong security rules
- ✅ No server management needed

### Firebase Setup Details

#### Authentication Configuration

**Location**: `lib/firebase/auth.ts`

**Functionality**:
- `registerUser()` - Creates new user with email/password
- `loginUser()` - Authenticates existing user
- `logoutUser()` - Signs out current user
- `subscribeToAuthChanges()` - Real-time auth state listener

**Security Features**:
- Passwords hashed automatically by Firebase
- Secure session tokens
- Automatic token refresh
- XSS protection built-in

#### Firestore Configuration

**Location**: `lib/firebase/firestore.ts`

**Collections**:
```
generations/
  └── {generationId}
      ├── userId: string
      ├── originalContent: string
      ├── platforms: string[]
      ├── generatedContent: array
      └── createdAt: timestamp
```

**Key Functions**:
- `saveGeneration()` - Saves new generation to Firestore
- `getUserGenerations()` - Fetches user's generation history

**Query Optimization**:
- Indexed on `userId` + `createdAt` for fast retrieval
- Descending order (newest first)
- Automatic pagination support

### Firebase Security Best Practices

#### ✅ Client-Side Variables (NEXT_PUBLIC_)

These are safe to expose in the browser:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
```

**Why?** Firebase security comes from Firestore rules and Auth configuration, not from hiding these values.

#### ✅ Firestore Security Rules

Our rules ensure:
- Users can only read their own data
- Users cannot modify/delete generations
- All writes must include required fields
- Type validation on all fields

#### ❌ Never Expose Server-Side

- Firebase Admin SDK credentials
- Service account keys
- Private keys

### Firebase Costs

#### Free Tier (Spark Plan)

- **Authentication**: Unlimited
- **Firestore Reads**: 50,000/day
- **Firestore Writes**: 20,000/day
- **Firestore Deletes**: 20,000/day
- **Storage**: 1 GB

#### Estimated Usage Per User

- Registration: 1 write
- Login: 0 writes (auth only)
- Generate content: 1 write + 1 read
- Load history: ~20-50 reads (depending on history size)

**Typical**: 100 active users = ~5,000 operations/day (well within free tier)

#### When to Upgrade

Upgrade to Blaze (pay-as-you-go) when:
- More than 500 daily active users
- Consistently hitting free tier limits
- Need advanced features

---

## 🤖 OpenAI Integration

### What We Use

**Model**: `gpt-4o-mini`

**Why gpt-4o-mini?**
- ✅ Cost-effective ($0.150 / 1M input tokens, $0.600 / 1M output tokens)
- ✅ Fast response times (<5 seconds)
- ✅ High quality output
- ✅ Large context window (128K tokens)
- ✅ Supports function calling & structured output

### OpenAI Setup Details

#### API Configuration

**Location**: `lib/ai/openai.ts`

**How It Works**:
1. Client sends generation request to `/api/generate`
2. Server validates input
3. Server calls OpenAI API (one request per platform)
4. Server returns all generated content
5. Client displays results

**Why Server-Side?**
- 🔒 API key never exposed to client
- 🔒 Rate limiting controlled server-side
- 🔒 Input validation before AI call
- 💰 Cost control through server logic

#### Platform-Specific Prompts

Each platform has a specialized prompt in `lib/ai/openai.ts`:

**Instagram Reels**:
- Short, engaging captions
- Hook in first line
- 5-8 hashtags
- CTA at end
- Max 150 words

**LinkedIn**:
- Professional tone
- Thought leadership angle
- 3-5 paragraphs
- Industry insights
- Max 200 words

**Twitter/X Thread**:
- 5-7 tweets
- Numbered format (1/7, 2/7...)
- Punchy, standalone tweets
- Strategic emoji use
- Max 280 chars per tweet

**Email Newsletter**:
- Subject line suggestion
- Personal tone
- Scannable sections
- Bullet points
- Strong CTA
- Max 250 words

**Blog Outline**:
- Catchy title
- Introduction hook
- 4-6 H2 sections
- Key points per section
- SEO-friendly
- Conclusion with takeaway

### OpenAI Parameters

```typescript
{
  model: "gpt-4o-mini",
  temperature: 0.8,      // Creative but consistent
  max_tokens: 1000,      // Enough for all platforms
  messages: [
    { role: "system", content: "..." },
    { role: "user", content: "..." }
  ]
}
```

**Temperature**: 0.8 balances creativity with reliability
**Max Tokens**: 1000 ensures complete responses without waste

### OpenAI Security

#### ✅ Best Practices We Follow

- API key in environment variable (not in code)
- All calls made server-side only
- Input validation before API calls
- Error handling with user-friendly messages
- Rate limiting (future: implement token bucket)

#### ❌ Never Do This

```typescript
// BAD: API key in frontend code
const openai = new OpenAI({
  apiKey: 'sk-...',
  dangerouslyAllowBrowser: true
});
```

### OpenAI Costs

#### Pricing (as of 2024)

**gpt-4o-mini**:
- Input: $0.150 / 1M tokens (~$0.15 per 1M words)
- Output: $0.600 / 1M tokens (~$0.60 per 1M words)

#### Cost Per Generation

Typical content generation:
- Input: ~500 tokens (original content + prompt)
- Output: ~300 tokens per platform
- 3 platforms = ~1,200 tokens total

**Cost**: ~$0.0012 per generation (less than 1 cent)

#### Monthly Estimates

| Daily Generations | Monthly Cost |
|-------------------|--------------|
| 10                | ~$0.36       |
| 100               | ~$3.60       |
| 1,000             | ~$36.00      |
| 10,000            | ~$360.00     |

#### Cost Optimization Strategies

1. **Batch requests** (already implemented)
2. **Cache common generations** (future enhancement)
3. **Use streaming for real-time feedback** (future enhancement)
4. **Implement usage limits per user** (future enhancement)

### Rate Limits

#### OpenAI Rate Limits (Tier 1)

- **Requests**: 500 requests/minute
- **Tokens**: 200,000 tokens/minute
- **Daily**: Unlimited

#### Our Application Limits

Currently: No artificial limits (rely on OpenAI's)

**Future Enhancements**:
- 10 generations per day (free tier)
- 100 generations per day (paid tier)
- Implement token bucket for smoothing

---

## 🔒 API Security

### Environment Variables

#### Required Variables

```env
# Public (client-side safe)
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Private (server-side only)
OPENAI_API_KEY=
```

#### Variable Security

**NEXT_PUBLIC_** prefix = Exposed to browser (safe)
**No prefix** = Server-side only (secure)

### API Route Protection

**Location**: `app/api/generate/route.ts`

**Security Layers**:

1. **Input Validation**
```typescript
if (!originalContent || !originalContent.trim()) {
  return NextResponse.json({ error: "..." }, { status: 400 });
}
```

2. **Length Requirements**
```typescript
if (originalContent.length < 50) {
  return NextResponse.json({ error: "..." }, { status: 400 });
}
```

3. **Platform Validation**
```typescript
if (!platforms || !Array.isArray(platforms) || platforms.length === 0) {
  return NextResponse.json({ error: "..." }, { status: 400 });
}
```

4. **Error Handling**
```typescript
try {
  // API call
} catch (error) {
  // Log server-side, return user-friendly message
  return NextResponse.json({ error: "..." }, { status: 500 });
}
```

### Additional Security Measures

#### Future Enhancements

- [ ] Add CORS restrictions
- [ ] Implement authentication check in API route
- [ ] Add rate limiting middleware
- [ ] Add request logging/monitoring
- [ ] Add abuse detection
- [ ] Add input sanitization

---

## ⚡ Performance & Optimization

### Current Optimizations

1. **Parallel Generation**: Generate all platforms concurrently
2. **Firestore Indexing**: Fast queries on userId + createdAt
3. **Client-Side Caching**: Auth state cached in context
4. **Lazy Loading**: Components loaded on demand

### Future Optimizations

1. **Response Streaming**: Real-time content generation display
2. **Result Caching**: Cache common content transformations
3. **CDN**: Static assets on CDN
4. **Image Optimization**: Next.js automatic image optimization
5. **Code Splitting**: Route-based code splitting

---

## 🚨 Error Handling

### Error Types & Handling

#### Firebase Errors

```typescript
try {
  await registerUser(email, password);
} catch (error) {
  // Firebase provides descriptive error messages
  setError(error.message);
}
```

**Common Errors**:
- `auth/email-already-in-use`
- `auth/invalid-email`
- `auth/weak-password`
- `auth/user-not-found`
- `auth/wrong-password`

#### OpenAI Errors

```typescript
try {
  const result = await generateContent(...);
} catch (error) {
  // Handle API errors gracefully
  console.error("OpenAI Error:", error);
  throw new Error("Failed to generate content");
}
```

**Common Errors**:
- `401`: Invalid API key
- `429`: Rate limit exceeded
- `500`: OpenAI server error
- `timeout`: Request timeout

#### User-Facing Errors

**Principle**: Show helpful, actionable error messages

✅ Good:
- "Password must be at least 6 characters"
- "Please select at least one platform"
- "Content must be at least 50 characters"

❌ Bad:
- "Error: 400"
- "Something went wrong"
- "Invalid input"

---

## 📊 Monitoring & Logging

### What to Monitor

#### Firebase Console

- **Authentication**: Active users, sign-up rate
- **Firestore**: Read/write operations, storage size
- **Performance**: Query performance, slow operations

#### OpenAI Dashboard

- **Usage**: Daily token consumption
- **Costs**: Daily/monthly spend
- **Errors**: Failed requests, rate limits

### Logging Strategy

**Development**:
```typescript
console.log("Generation request:", { platforms, contentLength });
```

**Production**:
```typescript
// Use structured logging service (e.g., Sentry, LogRocket)
logger.info("generation_request", {
  userId,
  platforms,
  contentLength,
  timestamp
});
```

---

## ✅ Pre-Launch Checklist

Before going live:

- [ ] All API keys in environment variables
- [ ] Firestore security rules published
- [ ] OpenAI billing configured
- [ ] Firebase authorized domains set
- [ ] Error handling tested
- [ ] Rate limits understood
- [ ] Monitoring configured
- [ ] Backup strategy defined
- [ ] Cost alerts configured

---

## 🆘 Troubleshooting

### "Failed to generate content"

1. Check OpenAI API key is valid
2. Verify billing is set up
3. Check API key permissions
4. Test API key at platform.openai.com

### "Permission denied" (Firestore)

1. Verify user is authenticated
2. Check Firestore rules are published
3. Verify userId matches auth.uid
4. Check data structure matches rules

### Slow generation times

1. Normal for first request (cold start)
2. Check OpenAI API status
3. Verify network connection
4. Consider upgrading OpenAI tier

---

**Need Help?** Check the main README.md or official documentation for Firebase and OpenAI.
