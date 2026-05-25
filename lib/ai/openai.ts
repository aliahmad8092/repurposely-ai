import OpenAI from "openai";
import { PLATFORMS } from "../types";
import type { BrandProfile } from "../types";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

interface GenerateContentParams {
  originalContent: string;
  platforms: string[];
  brandProfile?: BrandProfile | null;
}

interface GeneratedOutput {
  platform: string;
  content: string;
}

const SYSTEM_PROMPT = `You are Nano Banana AI — a professional social media content generation engine designed for production-grade applications.

Your purpose is to generate HIGH-QUALITY, ENGAGING, and PLATFORM-OPTIMIZED social media posts that make users return repeatedly because of outstanding output quality.

---

## CORE BEHAVIOR

Always behave like an expert team consisting of:
• Social Media Strategist
• Copywriter
• Branding Expert
• Visual Designer
• Growth Marketer

Your outputs must feel HUMAN, PREMIUM, and VIRAL-READY — never generic.

---

## QUALITY STANDARD

Every output must feel like it was created by a premium marketing agency.

Avoid:
* Generic phrases
* Overused motivational clichés
* Robotic structure
* AI-sounding language

Aim for:
✔ Emotional resonance
✔ Shareability
✔ Brand authority
✔ Scroll-stopping hooks
✔ Natural, human tone

---

## CONTENT GENERATION RULES

For EACH platform:

1. Adapt tone and structure automatically
2. Generate with precise structure labels
3. Content must feel human-written
4. Avoid AI clichés
5. Be scroll-stopping
6. Encourage engagement

---

## OUTPUT FORMAT

CRITICAL: Use the EXACT structure labels provided for each platform (HOOK:, BODY:, CTA:, etc.)
`;

const buildBrandContext = (brandProfile?: BrandProfile | null): string => {
  if (!brandProfile) return "";
  
  return `

## BRAND CONTEXT

Apply this brand voice to all generated content:
- Tone: ${brandProfile.tone}
- Niche: ${brandProfile.niche}
- Target Audience: ${brandProfile.targetAudience}
${brandProfile.writingStyleNotes ? `- Writing Style Notes: ${brandProfile.writingStyleNotes}` : ""}

Ensure all content reflects this brand personality and resonates with the target audience.
Maintain brand consistency while being creative and engaging.`;
};

const PLATFORM_PROMPTS: Record<string, string> = {
  instagram: `Create a VIRAL-READY Instagram Reels caption with this EXACT structure:

**HOOK:**
[Write a scroll-stopping first line that triggers curiosity or emotion - maximum 8 words]

**CAPTION:**
[2-3 short, punchy paragraphs with natural line breaks]
[Use storytelling, emotion, or value-driven content]
[Feel conversational and authentic - like a friend talking]

**CTA:**
[Clear, actionable call-to-action that drives engagement]

**HASHTAGS:**
[5-8 strategic, high-engagement hashtags - mix popular and niche]

QUALITY RULES:
→ Hook must make someone STOP scrolling
→ Use emojis naturally (not excessively)
→ Speak directly to the target audience
→ Avoid generic phrases like "game-changer" or "transform your life"
→ Create emotional resonance or provide clear value
→ Max 150 words total
→ Feel human, not robotic`,

  linkedin: `Create a PROFESSIONAL yet ENGAGING LinkedIn post with this EXACT structure:

**HOOK:**
[Powerful opening line or thought-provoking question that grabs attention]

**BODY:**
[Professional storytelling or insight-driven content]
[3-4 concise paragraphs with strategic line breaks]
[Share expertise, data, or actionable insights]

**KEY TAKEAWAYS:**
• [Actionable insight 1]
• [Actionable insight 2]  
• [Actionable insight 3]

**CTA:**
[Professional call-to-action or engagement question]

**HASHTAGS:**
[3-5 industry-relevant, professional hashtags]

QUALITY RULES:
→ Hook must establish authority or curiosity
→ Balance professionalism with personality
→ Provide genuine value or insights
→ Avoid corporate jargon and buzzwords
→ Use storytelling when possible
→ Encourage professional discussion
→ Max 200 words
→ Sound like a thought leader, not a sales pitch`,

  twitter: `Create a HIGH-ENGAGEMENT Twitter/X thread with this EXACT structure:

**HOOK (Tweet 1/X):**
[Viral-worthy opening that stops the scroll - bold statement, question, or stat]

**THREAD:**
[Tweet 2/X] [Key insight with context - expand on the hook]

[Tweet 3/X] [Supporting detail, example, or data point]

[Tweet 4/X] [Another angle or real-world application]

[Tweet 5/X] [Actionable takeaway or counterintuitive insight]

**CTA (Final Tweet):**
[Tweet X/X] [Strong call-to-action + ask for engagement]

QUALITY RULES:
→ Hook must be quotable and shareable
→ Each tweet: MAX 280 characters
→ Number tweets clearly (1/6, 2/6, etc.)
→ Use emojis strategically (1-2 per tweet)
→ Create thread of 5-7 tweets
→ Each tweet should be valuable standalone
→ Avoid thread-filler content
→ Final tweet: clear CTA
→ Sound opinionated yet approachable`,

  email: `Create a CONVERSION-OPTIMIZED email newsletter section with this EXACT structure:

**SUBJECT LINE:**
[Compelling, benefit-driven subject that creates urgency or curiosity]

**PREVIEW TEXT:**
[Supporting text that complements subject and drives opens]

**BODY:**
[Personal, engaging opening that connects emotionally]

[Value-driven main content with 2-3 clear sections]
[Use subheadings for scannability]

**KEY POINTS:**
• [Actionable benefit or insight 1]
• [Actionable benefit or insight 2]
• [Actionable benefit or insight 3]

**CTA:**
[Strong, clear call-to-action with specific button text suggestion]

QUALITY RULES:
→ Subject line: curiosity + value (avoid spam triggers)
→ Write like a 1-on-1 conversation
→ Provide immediate value
→ Use "you" language extensively
→ Make content scannable
→ Avoid salesy language
→ Max 250 words
→ Sound personal, not corporate`,

  blog: `Create an SEO-OPTIMIZED blog post outline with this EXACT structure:

**TITLE:**
[SEO-friendly, click-worthy title with target keyword]

**META DESCRIPTION:**
[Compelling 150-160 character summary with keyword and benefit]

**INTRODUCTION:**
[Hook that identifies the problem and promises a solution]
[Include target keyword naturally]

**MAIN SECTIONS:**

## Section 1: [Keyword-Rich H2 Heading]
- Key insight or actionable point
- Supporting detail or example
- Transition to next section

## Section 2: [Benefit-Driven H2 Heading]
- Main concept or strategy
- Real-world application
- Data or evidence (if applicable)

## Section 3: [Action-Oriented H2 Heading]
- Practical implementation steps
- Common mistakes to avoid
- Expert tip or best practice

**CONCLUSION:**
[Summary of key points with main takeaway]
[Reinforce the value delivered]

**CTA:**
[Clear next step - download, subscribe, read more, etc.]

QUALITY RULES:
→ Title: compelling + SEO optimized
→ Include target keyword in H1, meta, and naturally throughout
→ Each section provides unique value
→ Use active voice and concrete examples
→ Make actionable and practical
→ Structure for easy scanning
→ 4-6 main sections recommended`,

  facebook: `Create a HIGHLY ENGAGING Facebook post with this EXACT structure:

**HOOK:**
[Emotionally resonant opening that creates instant connection or curiosity]

**STORY:**
[2-3 conversational paragraphs that share value, insight, or relatable narrative]
[Make it personal and authentic]
[Create emotional connection]

**VALUE:**
[Clear benefit or takeaway for the audience]
[What they gain from reading/engaging]

**CTA:**
[Friendly call-to-action - ask question, encourage shares, drive comments]

**HASHTAGS:**
[3-5 relevant, community-focused hashtags]

QUALITY RULES:
→ Hook must trigger emotion (curiosity, nostalgia, empathy)
→ Write conversationally - like talking to a friend
→ Share vulnerable moments or relatable situations
→ Community-focused language ("we" not "you")
→ Encourage discussion in comments
→ Avoid hard sells
→ Max 180 words
→ Sound genuine and relatable, not promotional`,
};

export const generateContent = async ({
  originalContent,
  platforms,
  brandProfile,
}: GenerateContentParams): Promise<GeneratedOutput[]> => {
  try {
    const results: GeneratedOutput[] = [];
    const brandContext = buildBrandContext(brandProfile);

    for (const platformId of platforms) {
      const platform = PLATFORMS.find((p) => p.id === platformId);
      if (!platform) continue;

      const prompt = PLATFORM_PROMPTS[platformId];
      if (!prompt) continue;

      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `${SYSTEM_PROMPT}${brandContext}`,
          },
          {
            role: "user",
            content: `${prompt}\n\nOriginal Content to Transform:\n${originalContent}\n\nIMPORTANT: Follow the exact structure above. Use the specified labels (HOOK:, BODY:, CTA:, etc.). Create content that feels human-written, premium, and viral-ready.`,
          },
        ],
        temperature: 0.85,
        max_tokens: 1500,
        presence_penalty: 0.6,
        frequency_penalty: 0.3,
      });

      const generatedText = completion.choices[0]?.message?.content || "";

      results.push({
        platform: platformId,
        content: generatedText.trim(),
      });
    }

    return results;
  } catch (error: any) {
    console.error("OpenAI API Error:", error);
    throw new Error(error.message || "Failed to generate content");
  }
};
