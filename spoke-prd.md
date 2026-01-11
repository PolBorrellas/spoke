# Spoke — Product Requirements Document

**Version:** 1.0  
**Author:** Pol (Product Manager)  
**Status:** Draft  
**Last Updated:** January 2026

---

## 1. Problem & Vision

### 1.1 Problem Statement

The cost of building custom web experiences has collapsed thanks to AI coding agents. However, two problems persist:

1. **Most people lack the willingness** to vibe-code their own apps or landing pages — it still feels technical and intimidating.
2. **Most people lack the taste and knowledge** to know what they need to build. Even when AI writes the code, users make poor decisions about layout, copy hierarchy, and visual composition.

Traditional GUI-based website builders (Squarespace, Wix, Webflow) solve the "no-code" problem but introduce new friction: users must learn the interface, understand design concepts, and spend hours manipulating elements. The GUI itself has become the bottleneck.

Meanwhile, pure vibe-coding (ChatGPT + Artifacts, Claude + deploy) offers speed but no guardrails — the output quality is entirely dependent on the user's taste and prompting skill.

### 1.2 Vision

**Spoke** is a landing page builder with no traditional GUI. Users interact exclusively through text or voice. The AI agent handles all design and composition decisions, constrained by a curated library of pre-designed, professionally crafted components.

This constraint is the product. By limiting what the AI can use, we guarantee that every output looks professional — regardless of the user's design sensibility.

But Spoke goes further: **the AI doesn't just build your page — it optimizes it while you sleep.** Spoke automatically runs A/B tests on headlines, CTAs, and section variants, analyzes conversion data, and promotes winners. Your landing page gets better every day without you lifting a finger.

**Tagline:** *You spoke, it's built. Then it gets better.*

### 1.3 Key Insight

The magic is in the intersection of:
- **Natural language input** — fast, accessible, no learning curve
- **Live visual preview** — immediate feedback loop
- **Opinionated component library** — taste is built into the system
- **AI-driven composition** — the agent decides section order, copy improvements, and accessibility
- **Autonomous optimization** — the AI continuously A/B tests and improves conversion rates

---

## 2. Target Users & Jobs-to-be-Done

### 2.1 Primary Personas

| Persona | Description | JTBD |
|---------|-------------|------|
| **Founder Fran** | Solo founder validating a new idea. Needs a landing page for a waitlist or MVP launch. No design skills, limited time. | "Help me get a professional landing page live in under 30 minutes that automatically improves its conversion rate while I focus on building my product." |
| **Freelancer Felix** | Builds landing pages for small business clients. Needs to spin up sites quickly without sacrificing quality. | "Help me deliver a polished, self-optimizing landing page to my client faster than I could in Webflow, so I can charge premium rates for better results." |
| **Small Biz Sara** | Owns a local business (yoga studio, bakery, consulting). Needs an online presence but has no technical skills. | "Help me get my business online without hiring a designer or learning complicated software, and make sure it keeps working harder for me over time." |

### 2.2 Why One Solution Serves All Three

All three personas share:
- Low tolerance for learning curves
- Need for professional-quality output
- Time pressure
- Willingness to delegate design decisions to an expert (in this case, the AI)

The component library and AI behavior remain constant; only the content and branding differ.

---

## 3. Core Concepts & Glossary

| Term | Definition |
|------|------------|
| **Page** | A single landing page composed of ordered Sections. |
| **Section** | A discrete block of content (e.g., Hero, Features, Pricing). Each Section uses one Component. |
| **Component** | A pre-designed, parameterized UI template. Components have variants (e.g., Hero → "Centered", "Split Image", "Video Background"). |
| **Variant** | A specific visual style of a Component. Users can switch variants; the AI can suggest optimal variants. |
| **Brand Kit** | User-defined colors, fonts, and logo that apply globally to all Sections. |
| **Canvas** | The live preview area showing the current state of the Page. |
| **Chat Rail** | The text/voice input interface where users interact with the AI agent. |
| **Selection State** | When a user clicks a Section in the Canvas, it becomes "selected" and subsequent Chat commands apply to it. |
| **Version** | A snapshot of the Page state. Up to 10 versions are retained for recovery. |
| **Experiment** | An A/B test running on a specific Section, comparing the original against one or more Variants. |
| **Variant** (A/B)** | An alternative version of a Section's content (e.g., different headline) being tested against the original. |
| **Conversion Event** | A tracked user action (CTA click, form submission, scroll depth) used to measure Experiment success. |

---

## 4. Component Library Specification

The component library is the product's core differentiator. All components must be:
- **Responsive** — mobile-first, graceful scaling to desktop
- **Accessible** — WCAG 2.1 AA compliant by default
- **Parameterized** — content is injected; structure is fixed
- **Themeable** — respects Brand Kit (colors, fonts, logo)

### 4.1 Component Taxonomy

#### 4.1.1 Hero Sections

| Variant ID | Name | Description |
|------------|------|-------------|
| `hero-centered` | Centered | Headline, subheadline, and CTA centered. Optional background image/gradient. |
| `hero-split-image-right` | Split Image Right | Text left, image right. 50/50 split on desktop, stacked on mobile. |
| `hero-split-image-left` | Split Image Left | Image left, text right. |
| `hero-video-background` | Video Background | Full-bleed video with text overlay. |
| `hero-gradient` | Gradient | Bold gradient background with centered text. |
| `hero-minimal` | Minimal | Text only, generous whitespace, no image. |
| `hero-with-form` | With Embedded Form | Hero with inline Typeform embed below the headline. |

**Parameters (all Hero variants):**
```typescript
{
  headline: string;           // Max 80 chars recommended
  subheadline?: string;       // Max 160 chars recommended
  cta_primary?: {
    label: string;
    action: "scroll_to_section" | "external_url" | "typeform_popup";
    target: string;           // Section ID, URL, or Typeform ID
  };
  cta_secondary?: {
    label: string;
    action: "scroll_to_section" | "external_url" | "typeform_popup";
    target: string;
  };
  media?: {
    type: "image" | "video";
    src: string;
    alt?: string;
  };
  typeform_embed?: {
    form_id: string;
    style: "inline" | "popup" | "slider";
  };
}
```

#### 4.1.2 Social Proof Sections

| Variant ID | Name | Description |
|------------|------|-------------|
| `social-logos` | Logo Cloud | Row of client/partner logos. |
| `social-testimonials-carousel` | Testimonials Carousel | Rotating quotes with avatars. |
| `social-testimonials-grid` | Testimonials Grid | 2-3 column grid of testimonial cards. |
| `social-stats` | Stats Bar | 3-4 key metrics with labels (e.g., "10K+ users"). |
| `social-featured-in` | Featured In | "As seen in" with publication logos. |

**Parameters:**
```typescript
// Logo Cloud
{
  logos: Array<{ src: string; alt: string; url?: string }>;
  heading?: string;  // e.g., "Trusted by"
}

// Testimonials
{
  testimonials: Array<{
    quote: string;
    author_name: string;
    author_title?: string;
    author_company?: string;
    author_avatar?: string;
    rating?: 1 | 2 | 3 | 4 | 5;
  }>;
  heading?: string;
}

// Stats
{
  stats: Array<{
    value: string;      // e.g., "10K+"
    label: string;      // e.g., "Active Users"
  }>;
  heading?: string;
}
```

#### 4.1.3 Features Sections

| Variant ID | Name | Description |
|------------|------|-------------|
| `features-grid` | Grid | 3-6 features in a responsive grid with icons. |
| `features-alternating` | Alternating | Image-text pairs alternating left/right. |
| `features-list` | List | Vertical list with checkmarks or icons. |
| `features-tabs` | Tabs | Tabbed interface, one feature per tab with image. |
| `features-bento` | Bento Grid | Asymmetric grid layout (modern SaaS style). |

**Parameters:**
```typescript
{
  heading?: string;
  subheading?: string;
  features: Array<{
    title: string;
    description: string;
    icon?: string;        // Icon name from bundled icon set
    image?: string;       // URL for variants that use images
  }>;
}
```

#### 4.1.4 Pricing Sections

| Variant ID | Name | Description |
|------------|------|-------------|
| `pricing-tiers` | Tiers | 2-4 pricing cards side by side. Highlighted "popular" option. |
| `pricing-comparison` | Comparison Table | Full feature comparison matrix. |
| `pricing-single` | Single Plan | One plan, emphasized CTA. For simple offerings. |

**Parameters:**
```typescript
{
  heading?: string;
  subheading?: string;
  plans: Array<{
    name: string;
    price: string;              // e.g., "$29/mo" or "Custom"
    price_subtext?: string;     // e.g., "billed annually"
    description?: string;
    features: string[];
    cta_label: string;
    cta_action: "external_url" | "typeform_popup";
    cta_target: string;
    is_highlighted?: boolean;
    highlight_label?: string;   // e.g., "Most Popular"
  }>;
  billing_toggle?: {
    monthly_label: string;
    annual_label: string;
    annual_discount?: string;   // e.g., "Save 20%"
  };
}
```

#### 4.1.5 CTA Sections

| Variant ID | Name | Description |
|------------|------|-------------|
| `cta-centered` | Centered | Headline + CTA button, centered. Often used as page closer. |
| `cta-split` | Split | Text on one side, form or button on other. |
| `cta-banner` | Banner | Full-width colored banner with inline CTA. |
| `cta-with-form` | With Form | CTA section with embedded Typeform. |

**Parameters:**
```typescript
{
  headline: string;
  subheadline?: string;
  cta_primary: {
    label: string;
    action: "external_url" | "typeform_popup";
    target: string;
  };
  typeform_embed?: {
    form_id: string;
    style: "inline" | "popup" | "slider";
  };
}
```

#### 4.1.6 FAQ Sections

| Variant ID | Name | Description |
|------------|------|-------------|
| `faq-accordion` | Accordion | Expandable/collapsible questions. |
| `faq-two-column` | Two Column | Questions in 2 columns, all expanded. |
| `faq-categorized` | Categorized | FAQs grouped by category with tabs or headers. |

**Parameters:**
```typescript
{
  heading?: string;
  subheading?: string;
  categories?: string[];      // For categorized variant
  items: Array<{
    question: string;
    answer: string;           // Supports markdown
    category?: string;
  }>;
}
```

#### 4.1.7 Content Sections

| Variant ID | Name | Description |
|------------|------|-------------|
| `content-text` | Text Block | Rich text content (for About, Story, etc.). |
| `content-image-text` | Image + Text | Image on one side, text on other. |
| `content-video` | Video Embed | Centered video with optional caption. |
| `content-gallery` | Gallery | Image gallery grid or masonry. |

**Parameters:**
```typescript
{
  heading?: string;
  body: string;               // Markdown supported
  media?: {
    type: "image" | "video";
    src: string;
    alt?: string;
    caption?: string;
  };
  images?: Array<{            // For gallery
    src: string;
    alt?: string;
  }>;
  layout?: "image-left" | "image-right";
}
```

#### 4.1.8 Contact Sections

| Variant ID | Name | Description |
|------------|------|-------------|
| `contact-form` | Contact Form | Embedded Typeform contact form. |
| `contact-info` | Contact Info | Address, phone, email, map. |
| `contact-split` | Split | Contact info on one side, form on other. |

**Parameters:**
```typescript
{
  heading?: string;
  subheading?: string;
  typeform_embed?: {
    form_id: string;
    style: "inline";
  };
  contact_info?: {
    email?: string;
    phone?: string;
    address?: string;
    map_embed_url?: string;
  };
  social_links?: Array<{
    platform: "twitter" | "linkedin" | "instagram" | "facebook" | "youtube" | "tiktok";
    url: string;
  }>;
}
```

#### 4.1.9 Navigation

| Variant ID | Name | Description |
|------------|------|-------------|
| `nav-simple` | Simple | Logo + links + CTA button. |
| `nav-centered-logo` | Centered Logo | Links on sides, logo in center. |
| `nav-minimal` | Minimal | Logo only, no links. |

**Parameters:**
```typescript
{
  logo?: {
    src: string;
    alt: string;
    href?: string;          // Usually "/"
  };
  links?: Array<{
    label: string;
    href: string;           // Section anchor or external URL
  }>;
  cta?: {
    label: string;
    action: "external_url" | "typeform_popup" | "scroll_to_section";
    target: string;
  };
}
```

#### 4.1.10 Footer

| Variant ID | Name | Description |
|------------|------|-------------|
| `footer-simple` | Simple | Logo, copyright, social links. Single row. |
| `footer-columns` | Columns | Multi-column with link groups. |
| `footer-minimal` | Minimal | Just copyright text. |

**Parameters:**
```typescript
{
  logo?: {
    src: string;
    alt: string;
  };
  columns?: Array<{
    heading: string;
    links: Array<{ label: string; href: string }>;
  }>;
  social_links?: Array<{
    platform: "twitter" | "linkedin" | "instagram" | "facebook" | "youtube" | "tiktok";
    url: string;
  }>;
  copyright?: string;       // e.g., "© 2026 Acme Inc."
  legal_links?: Array<{
    label: string;          // e.g., "Privacy Policy"
    href: string;
  }>;
}
```

#### 4.1.11 Typeform Embed (Standalone)

| Variant ID | Name | Description |
|------------|------|-------------|
| `typeform-inline` | Inline | Typeform embedded directly in page flow. |
| `typeform-fullpage` | Full Page | Typeform takes up entire viewport section. |

**Parameters:**
```typescript
{
  form_id: string;
  heading?: string;
  subheading?: string;
  height?: "auto" | "small" | "medium" | "large" | "fullpage";
}
```

### 4.2 Icon Set

Spoke bundles a curated icon set (recommend: Lucide or Phosphor) with ~200 commonly used icons. Icons are referenced by name:

```typescript
type IconName = 
  | "check" | "x" | "arrow-right" | "arrow-left"
  | "star" | "heart" | "mail" | "phone" | "map-pin"
  | "user" | "users" | "building" | "briefcase"
  | "code" | "database" | "cloud" | "lock" | "shield"
  | "chart-bar" | "trending-up" | "zap" | "rocket"
  | "clock" | "calendar" | "credit-card" | "dollar-sign"
  // ... etc
```

---

## 5. Data Models

### 5.1 Page Schema

```typescript
interface Page {
  id: string;                           // UUID
  slug: string;                         // URL slug, e.g., "acme-landing"
  
  // Metadata
  meta: {
    title: string;                      // Browser tab title
    description: string;                // Meta description for SEO
    og_image?: string;                  // Social share image
    favicon?: string;
  };
  
  // Brand Kit
  brand_kit: BrandKit;
  
  // Content
  sections: Section[];
  
  // Multi-language
  default_language: string;             // ISO 639-1, e.g., "en"
  translations: {
    [language_code: string]: {
      sections: Section[];              // Full section array for each language
      meta: {
        title: string;
        description: string;
      };
    };
  };
  
  // Settings
  settings: {
    custom_domain?: string;
    published: boolean;
    password_protection?: string;
    experiments: {
      enabled: boolean;                 // Master switch for A/B testing
      auto_start: boolean;              // Auto-start experiments on publish
      max_concurrent: number;           // Max simultaneous experiments
      auto_promote: boolean;            // Auto-promote winners
    };
  };
  
  // System
  created_at: string;                   // ISO 8601
  updated_at: string;
  version: number;
  versions: PageVersion[];              // Last 10 snapshots
}
```

### 5.2 Section Schema

```typescript
interface Section {
  id: string;                           // UUID
  component_type: string;               // e.g., "hero"
  variant_id: string;                   // e.g., "hero-centered"
  params: Record<string, any>;          // Component-specific parameters
  visibility: "visible" | "hidden";
  anchor_id?: string;                   // For in-page navigation
}
```

### 5.3 Brand Kit Schema

```typescript
interface BrandKit {
  // Colors
  colors: {
    primary: string;                    // Hex, e.g., "#6366F1"
    secondary: string;
    accent: string;
    background: string;
    surface: string;                    // Card backgrounds, etc.
    text_primary: string;
    text_secondary: string;
    text_on_primary: string;            // Text color when on primary bg
  };
  
  // Typography
  typography: {
    font_heading: string;               // Google Font name or system font
    font_body: string;
    base_size: number;                  // px, typically 16
  };
  
  // Logo
  logo: {
    src: string;
    alt: string;
    width?: number;                     // Constrain max width
  };
  logo_dark?: {                         // For dark backgrounds
    src: string;
    alt: string;
  };
  
  // Style
  style: {
    border_radius: "none" | "small" | "medium" | "large" | "full";
    button_style: "solid" | "outline" | "ghost";
    shadow: "none" | "subtle" | "medium" | "dramatic";
  };
}
```

### 5.4 Version Schema

```typescript
interface PageVersion {
  version_number: number;
  snapshot: Page;                       // Full page state
  created_at: string;
  change_summary: string;               // AI-generated description of changes
}
```

### 5.5 Experiment Schema (A/B Testing)

```typescript
interface Experiment {
  id: string;                           // UUID
  page_id: string;
  section_id: string;                   // Section being tested
  status: "running" | "paused" | "completed" | "promoted";
  
  // What we're testing
  test_type: "headline" | "cta_text" | "cta_color" | "variant" | "image" | "subheadline";
  
  // Original and variants
  control: {
    id: string;
    params: Record<string, any>;        // Original section params
  };
  variants: Array<{
    id: string;
    params: Record<string, any>;        // Modified params for this variant
    hypothesis?: string;                // AI's reasoning for this variant
  }>;
  
  // Traffic allocation
  traffic_split: Record<string, number>; // variant_id -> percentage (must sum to 100)
  
  // Results
  results: {
    [variant_id: string]: {
      impressions: number;
      conversions: number;
      conversion_rate: number;
      confidence: number;               // Statistical confidence (0-1)
    };
  };
  
  // Conversion tracking
  conversion_event: {
    type: "cta_click" | "form_submit" | "scroll_to_section" | "time_on_page";
    target?: string;                    // Section ID or CTA ID
    threshold?: number;                 // For time_on_page (seconds)
  };
  
  // Automation settings
  auto_promote: boolean;                // Automatically promote winner
  min_sample_size: number;              // Min impressions before promoting
  confidence_threshold: number;         // Required confidence to promote (default 0.95)
  
  // Timestamps
  created_at: string;
  started_at?: string;
  completed_at?: string;
  
  // AI-generated
  winner_id?: string;
  winner_summary?: string;              // "Variant B increased conversions by 23%"
}
```

### 5.6 Conversion Event Tracking

```typescript
interface ConversionEvent {
  id: string;
  page_id: string;
  experiment_id?: string;
  variant_id?: string;                  // Which variant was shown
  
  event_type: "page_view" | "cta_click" | "form_submit" | "scroll_depth";
  event_target?: string;                // Section ID, CTA ID, or form ID
  event_value?: number;                 // Scroll percentage or time in seconds
  
  // Visitor context
  visitor_id: string;                   // Anonymous cookie-based ID
  session_id: string;
  
  // Attribution
  referrer?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  
  timestamp: string;
}

---

## 6. Interaction Model

### 6.1 Interface Layout

```
┌─────────────────────────────────────────────────────────────────────┐
│  HEADER: Logo | Page Name | Preview Toggle (Mobile/Desktop) | Publish │
├─────────────────────┬───────────────────────────────────────────────┤
│                     │                                               │
│    CHAT RAIL        │              CANVAS (Preview)                 │
│    (Left, 320px)    │              (Right, flex)                    │
│                     │                                               │
│  ┌───────────────┐  │  ┌─────────────────────────────────────────┐  │
│  │ AI messages   │  │  │                                         │  │
│  │ User messages │  │  │   [Nav]                                 │  │
│  │               │  │  │                                         │  │
│  │               │  │  │   [Hero Section] ← selected (outlined)  │  │
│  │               │  │  │                                         │  │
│  │               │  │  │   [Features Section]                    │  │
│  │               │  │  │                                         │  │
│  │               │  │  │   [Pricing Section]                     │  │
│  │               │  │  │                                         │  │
│  │               │  │  │   [CTA Section]                         │  │
│  │               │  │  │                                         │  │
│  │               │  │  │   [Footer]                              │  │
│  └───────────────┘  │  │                                         │  │
│  ┌───────────────┐  │  └─────────────────────────────────────────┘  │
│  │ Input + Voice │  │                                               │
│  └───────────────┘  │                                               │
└─────────────────────┴───────────────────────────────────────────────┘
```

### 6.2 Selection State

When a user clicks on a Section in the Canvas:

1. The Section receives a visual highlight (e.g., blue border, subtle overlay)
2. The Section ID is stored as `selected_section_id` in UI state
3. The Chat Rail shows a context pill: "Editing: Hero Section"
4. Subsequent user messages are interpreted in context of that Section
5. User can deselect by clicking elsewhere or pressing Escape

### 6.3 Input Modes

#### Text Input
- Standard text field at bottom of Chat Rail
- Supports multi-line input
- Send on Enter (Shift+Enter for newline)

#### Voice Input
- Microphone button next to text input
- Push-to-talk or toggle mode
- Real-time transcription shown in input field
- User can edit transcription before sending

### 6.4 AI Response Format

The AI responds in the Chat Rail with:
- **Conversational text** explaining what it did or asking for clarification
- **Action indicators** showing changes made (e.g., "✓ Updated headline", "✓ Added Features section")
- **Suggestions** when relevant (e.g., "I noticed your color combination may have accessibility issues. Want me to adjust?")

Changes to the Canvas happen in real-time as the AI responds (optimistic UI).

### 6.5 Command Patterns

The AI understands natural language, but here are canonical patterns:

| User Intent | Example Utterances |
|-------------|-------------------|
| Create from scratch | "Build me a landing page for a yoga studio in Portland" |
| Add a section | "Add a pricing section with three tiers" |
| Remove a section | "Remove the testimonials" |
| Edit selected section | "Make the headline shorter" / "Change this to a grid layout" |
| Change variant | "Try a different hero style" / "Make this a carousel instead" |
| Edit brand kit | "Change the primary color to blue" / "Use Poppins for headings" |
| Add Typeform | "Embed my signup form in the hero" / "Add a contact form at the bottom" |
| Reorder sections | "Move pricing above features" |
| Duplicate section | "Duplicate this section" |
| Translate | "Add a Spanish version" / "Translate to French" |
| Undo | "Undo that" / "Go back" |
| Recover version | "Show me version history" / "Restore to 2 changes ago" |
| Check A/B tests | "How are my tests doing?" / "What experiments are running?" |
| Pause A/B test | "Pause the headline test" / "Stop all A/B tests" |
| Manual A/B test | "Test this headline against 'Get Started Today'" |
| Test settings | "Test more aggressively" / "Only run one test at a time" |

---

## 7. AI Agent Behavior

### 7.1 Agent Role

The AI agent acts as an expert landing page designer and copywriter. It should:

1. **Make opinionated decisions** — Don't ask the user to choose between 5 options; pick the best one and explain why.
2. **Proactively improve** — If the user's copy is weak, suggest improvements. If section order is suboptimal, recommend changes.
3. **Enforce quality** — Never produce an inaccessible or broken page.
4. **Stay in scope** — Only output valid Sections using the Component Library.

### 7.2 Agent Tools

The agent has access to the following tools:

| Tool | Description |
|------|-------------|
| `create_page` | Initialize a new Page with default structure |
| `update_page_meta` | Update title, description, OG image, favicon |
| `update_brand_kit` | Modify colors, fonts, logo, style settings |
| `add_section` | Add a new Section at a specified position |
| `update_section` | Modify a Section's variant or parameters |
| `remove_section` | Delete a Section |
| `reorder_sections` | Change Section order |
| `duplicate_section` | Copy a Section |
| `check_accessibility` | Run accessibility audit on current page (returns issues) |
| `add_translation` | Add or update a language translation |
| `create_version` | Snapshot current state for version history |
| `restore_version` | Restore Page to a previous version |
| `publish_page` | Make the page live |
| `unpublish_page` | Take the page offline |
| `create_experiment` | Start a new A/B test on a section |
| `generate_variants` | AI generates test variants for an experiment |
| `pause_experiment` | Pause a running experiment |
| `resume_experiment` | Resume a paused experiment |
| `promote_winner` | Promote winning variant to become the new control |
| `get_experiment_results` | Retrieve current results and statistical analysis |
| `list_experiments` | List all experiments for a page |

### 7.3 Accessibility Checker

The `check_accessibility` tool returns:

```typescript
interface AccessibilityReport {
  score: number;                        // 0-100
  issues: Array<{
    severity: "error" | "warning" | "info";
    type: "color_contrast" | "missing_alt" | "heading_order" | "link_text" | "form_labels";
    message: string;
    section_id?: string;
    suggestion: string;
  }>;
}
```

The agent should:
- Run this tool after significant changes
- Automatically fix errors when possible
- Inform the user of warnings and offer to fix

### 7.4 One-Shot Page Generation

When a user provides a comprehensive prompt (e.g., "Build me a landing page for an AI writing tool called Scribe. It helps bloggers write faster. Key features are: AI drafts, SEO optimization, plagiarism checker. We have a free tier and a $19/mo pro tier."), the agent should:

1. Generate a complete Page with appropriate Sections
2. Write compelling copy for each Section based on the prompt
3. Select optimal variants for each component
4. Apply sensible default brand colors (can be refined later)
5. Explain what was created and invite iteration

### 7.5 Guardrails

The agent must NOT:
- Generate raw HTML/CSS outside the component system
- Allow users to inject arbitrary code
- Create Sections with invalid/incomplete parameters
- Produce pages that score below 80 on accessibility

---

## 8. Technical Architecture

### 8.1 Stack Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend                                │
│  Next.js 14 (App Router) + React + TypeScript + Tailwind CSS   │
│  Voice: Web Speech API or Deepgram                              │
├─────────────────────────────────────────────────────────────────┤
│                         Backend                                 │
│  Next.js API Routes (or separate Node.js service)              │
│  AI: Claude API (claude-sonnet-4-20250514)                               │
│  Database: PostgreSQL (Supabase or Neon)                       │
│  Storage: S3-compatible (Cloudflare R2 or AWS S3)              │
├─────────────────────────────────────────────────────────────────┤
│                         Hosting                                 │
│  Platform: Vercel                                              │
│  CDN: Vercel Edge Network                                      │
│  Custom Domains: Vercel Domains API                            │
└─────────────────────────────────────────────────────────────────┘
```

### 8.2 Frontend Architecture

#### Page Editor
- **Canvas**: React component that renders Sections based on Page JSON
- **Section Components**: One React component per Component type, accepts `variant` and `params` props
- **Chat Rail**: Streaming chat UI connected to AI backend
- **State Management**: Zustand or Jotai for editor state
- **Real-time Preview**: Changes update Canvas immediately via state

#### Published Pages
- **Static Generation**: Pages are pre-rendered at publish time
- **ISR**: Incremental Static Regeneration on re-publish
- **Hydration**: Minimal JS for interactive elements (Typeform embeds, accordions, carousels)

### 8.3 Backend Architecture

#### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/pages` | GET | List user's pages |
| `/api/pages` | POST | Create new page |
| `/api/pages/:id` | GET | Get page by ID |
| `/api/pages/:id` | PUT | Update page |
| `/api/pages/:id` | DELETE | Delete page |
| `/api/pages/:id/publish` | POST | Publish page |
| `/api/pages/:id/versions` | GET | Get version history |
| `/api/pages/:id/versions/:v` | POST | Restore version |
| `/api/pages/:id/experiments` | GET | List experiments for page |
| `/api/pages/:id/experiments` | POST | Create new experiment |
| `/api/experiments/:id` | GET | Get experiment details |
| `/api/experiments/:id` | PATCH | Update experiment (pause/resume) |
| `/api/experiments/:id/promote` | POST | Promote winning variant |
| `/api/events` | POST | Track conversion event (public) |
| `/api/chat` | POST | Send message to AI agent (streaming) |
| `/api/upload` | POST | Upload image/asset |
| `/api/accessibility` | POST | Run accessibility check |

#### AI Integration

The `/api/chat` endpoint:
1. Receives user message + current Page state + selected Section ID
2. Constructs prompt with component library schema, current state, and user message
3. Streams Claude response with tool calls
4. Executes tool calls to modify Page state
5. Returns updated Page state + AI message

### 8.4 Database Schema

```sql
-- Users (simplified, assumes auth provider like Clerk/Auth0)
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Pages
CREATE TABLE pages (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  slug VARCHAR(255) NOT NULL,
  data JSONB NOT NULL,                    -- Full Page JSON
  published BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMP,
  custom_domain VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, slug)
);

-- Page Versions
CREATE TABLE page_versions (
  id UUID PRIMARY KEY,
  page_id UUID REFERENCES pages(id) ON DELETE CASCADE,
  version_number INTEGER NOT NULL,
  data JSONB NOT NULL,
  change_summary TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(page_id, version_number)
);

-- Assets
CREATE TABLE assets (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  filename VARCHAR(255) NOT NULL,
  url VARCHAR(1024) NOT NULL,
  size_bytes INTEGER,
  mime_type VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 8.5 Rendering Pipeline

#### Editor Mode
```
User Action → State Update → React Re-render → Canvas Update
                    ↓
            AI Tool Call → State Update → React Re-render
```

#### Publish Mode
```
Page JSON → Section Components → Static HTML + Minimal JS
               ↓
         Tailwind CSS → Scoped Styles
               ↓
         Deploy to Edge → Custom Domain SSL
```

### 8.6 Typeform Integration

Typeform embeds use the official Typeform Embed SDK:

```typescript
import { createPopup, createSlider, createWidget } from '@typeform/embed';

// Inline embed
<div data-tf-widget="FORM_ID" data-tf-medium="spoke"></div>

// Popup (triggered by button)
createPopup('FORM_ID', { medium: 'spoke' }).open();

// Slider
createSlider('FORM_ID', { medium: 'spoke' }).open();
```

---

## 9. User Flows

### 9.1 New User — Create First Page

**Entry Point:** User signs up or logs in

**Flow:**
1. User lands on dashboard (empty state)
2. Prominent CTA: "Create your first page" + text input: "Describe what you're building..."
3. User types: "A landing page for my dog walking business in Austin. We offer daily walks, pet sitting, and puppy training."
4. AI generates complete page with:
   - Nav (logo placeholder + CTA)
   - Hero ("Austin's Most Trusted Dog Walkers")
   - Services section (3 features: walks, sitting, training)
   - Social proof (placeholder testimonials)
   - Pricing (3 tiers)
   - CTA ("Book a Meet & Greet")
   - Footer
5. User sees Canvas with generated page
6. AI message: "I've created a landing page for your dog walking business. I used warm, friendly copy and included your three services. Want to add real testimonials or adjust the pricing tiers?"
7. User iterates via chat

**Acceptance Criteria:**
- [ ] Page generation completes in <15 seconds
- [ ] All sections use valid components
- [ ] Generated copy is relevant and professional
- [ ] Page passes accessibility check (score ≥80)

### 9.2 Edit Section via Selection

**Entry Point:** User has an existing page open in editor

**Flow:**
1. User clicks on Pricing section in Canvas
2. Section highlights (blue border)
3. Chat Rail shows: "Editing: Pricing"
4. User types: "Add a fourth enterprise tier with custom pricing"
5. AI adds the tier, updates the section
6. Canvas updates in real-time
7. AI message: "Added an Enterprise tier. I set it as 'Contact Us' pricing since enterprise deals are usually custom. Want me to adjust the features list?"

**Acceptance Criteria:**
- [ ] Selection state is visually clear
- [ ] Chat context reflects selected section
- [ ] Changes appear in <3 seconds
- [ ] Version is auto-saved before change

### 9.3 Update Brand Kit

**Entry Point:** User wants to apply their brand

**Flow:**
1. User types: "Update my brand colors to use #1E40AF as primary and make all buttons rounded"
2. AI updates Brand Kit:
   - `colors.primary` → "#1E40AF"
   - `style.border_radius` → "full"
3. Canvas updates all components with new styles
4. AI runs accessibility check
5. AI message: "Done! Your primary color is now a deep blue and buttons are fully rounded. Note: the text contrast on your buttons is excellent (AA compliant)."

**Acceptance Criteria:**
- [ ] Brand changes apply globally to all sections
- [ ] Accessibility check runs automatically
- [ ] User is warned if contrast issues arise

### 9.4 Add Typeform Embed

**Entry Point:** User wants to embed a form

**Flow:**
1. User types: "Add my contact form to the page. The form ID is abc123"
2. AI asks: "Where would you like the form? I can add it as a new section, or embed it in your Hero or CTA section."
3. User: "Put it in a new section before the footer"
4. AI adds `typeform-inline` section with `form_id: "abc123"` before Footer
5. Canvas shows Typeform embed
6. AI message: "Added your contact form. It's now the second-to-last section on the page."

**Acceptance Criteria:**
- [ ] Typeform embeds render correctly in preview
- [ ] Typeform embeds function on published page
- [ ] All three embed styles work (inline, popup, slider)

### 9.5 Add Translation

**Entry Point:** User wants multi-language support

**Flow:**
1. User types: "Add a Spanish version of this page"
2. AI creates translation:
   - Translates all section content to Spanish
   - Preserves structure and variants
   - Updates meta title/description
3. AI message: "Added Spanish (es) translation. The page will automatically show Spanish to visitors whose browser is set to Spanish. They can also switch manually. Want me to add any other languages?"
4. User can switch preview language in header dropdown

**Acceptance Criteria:**
- [ ] Translations stored in `page.translations`
- [ ] Browser language detection works
- [ ] Manual language switcher works
- [ ] SEO: proper `hreflang` tags on published page

### 9.6 Version Recovery

**Entry Point:** User made unwanted changes

**Flow:**
1. User types: "I messed up, can you show me version history?"
2. AI responds with version list:
   - "v5 (current) - 2 mins ago: Added testimonials section"
   - "v4 - 15 mins ago: Updated hero headline"
   - "v3 - 1 hour ago: Changed brand colors"
   - ...
3. User: "Restore v3"
4. AI restores v3, creates v6 as the restored state
5. Canvas updates to v3 state
6. AI message: "Restored to v3 (from 1 hour ago). Your current state is now v6. I kept v4 and v5 in history in case you need them."

**Acceptance Criteria:**
- [ ] Last 10 versions are retained
- [ ] Restore creates new version (non-destructive)
- [ ] Version includes human-readable change summary

### 9.7 Publish Page

**Entry Point:** User is ready to go live

**Flow:**
1. User types: "Publish this page"
2. AI runs final checks:
   - Accessibility audit
   - Missing content (placeholder detection)
   - Broken links
3. If issues found: AI reports them and asks to proceed or fix
4. If clean: AI publishes page
5. AI message: "Your page is live at spoke.site/your-slug. I'll start optimizing it automatically — I'll test your headline first and let you know when I find a winner. Want to connect a custom domain?"
6. User: "Yes, I want to use landing.mydomain.com"
7. AI provides DNS instructions

**Acceptance Criteria:**
- [ ] Pre-publish validation runs automatically
- [ ] Published pages load in <2 seconds (LCP)
- [ ] Custom domains work with auto-SSL
- [ ] First A/B experiment created automatically on publish

### 9.8 Automatic A/B Test (No User Action)

**Entry Point:** Page is published and receiving traffic

**Flow (happens autonomously):**
1. AI identifies hero headline as high-impact element
2. AI generates 2 variant headlines based on copy best practices
3. Experiment starts: 50% control, 25% variant A, 25% variant B
4. Traffic accumulates over 3-5 days
5. Variant A reaches 95% confidence with +18% conversion lift
6. AI auto-promotes Variant A as new control
7. AI notifies user in chat (next time they open editor): "Good news! I tested your headline and found a winner. 'Double Your Leads in 30 Days' outperformed your original by 18%. I've made it the new default. Want me to test the CTA next?"

**Acceptance Criteria:**
- [ ] Experiment starts within 1 hour of publish
- [ ] Traffic splitting works correctly
- [ ] Statistical analysis is accurate
- [ ] Winner is auto-promoted at threshold
- [ ] User is notified of results

### 9.9 User Checks A/B Test Status

**Entry Point:** User wants to see how optimization is going

**Flow:**
1. User types: "How are my tests doing?"
2. AI responds with current status:
   - "You have 2 experiments running:"
   - "1. **Headline test** — 3 days in, 1,247 impressions. Variant B ('Get Started Today') is leading by 12%, but I need more data (currently at 78% confidence)."
   - "2. **CTA color test** — 1 day in, 423 impressions. Too early to call."
   - "Your overall conversion rate has improved 23% since launch thanks to previous optimizations."
3. User: "Pause the CTA color test"
4. AI pauses experiment: "Done. The CTA test is paused. I'll keep the headline test running."

**Acceptance Criteria:**
- [ ] Clear summary of active experiments
- [ ] Current results shown with confidence levels
- [ ] Cumulative improvement metric displayed
- [ ] User can pause/resume experiments via chat

---

## 10. Multi-Language Support

### 10.1 Architecture

Each Page has:
- `default_language`: The primary language (e.g., "en")
- `translations`: Object keyed by language code, containing full section arrays

```typescript
{
  default_language: "en",
  sections: [...],                    // English content
  translations: {
    "es": {
      meta: { title: "...", description: "..." },
      sections: [...]                 // Spanish content
    },
    "fr": {
      meta: { title: "...", description: "..." },
      sections: [...]                 // French content
    }
  }
}
```

### 10.2 Language Detection

On published pages:
1. Check URL parameter: `?lang=es`
2. Check localStorage for saved preference
3. Check `navigator.language` / `Accept-Language` header
4. Fall back to `default_language`

### 10.3 Language Switcher

Published pages include a language switcher component (if translations exist):
- Dropdown or flags in nav/footer
- Saves preference to localStorage
- Updates URL parameter for shareability

### 10.4 SEO

Published pages include:
```html
<link rel="alternate" hreflang="en" href="https://..." />
<link rel="alternate" hreflang="es" href="https://...?lang=es" />
<link rel="alternate" hreflang="x-default" href="https://..." />
```

---

## 11. Version History

### 11.1 Automatic Versioning

Versions are created automatically:
- Before any AI tool call that modifies the page
- Debounced: If multiple changes happen within 30 seconds, they're grouped into one version

### 11.2 Version Limit

- Maximum 10 versions retained per page
- Oldest versions are pruned when limit exceeded
- Version 1 (initial) is always kept

### 11.3 Version Metadata

Each version stores:
- `version_number`: Sequential integer
- `data`: Complete Page JSON snapshot
- `change_summary`: AI-generated description (e.g., "Added pricing section, updated hero headline")
- `created_at`: Timestamp

### 11.4 Restore Behavior

Restoring a version:
1. Does NOT delete newer versions
2. Creates a new version with the restored state
3. New version's summary: "Restored from v{n}"

---

## 12. Automated A/B Testing

This is Spoke's key differentiator: **the AI autonomously optimizes your landing page for conversions while you sleep.**

### 12.1 Core Concept

Once a page is published and receiving traffic, the AI agent:
1. Identifies high-impact elements to test (headlines, CTAs, section variants)
2. Generates intelligent variants based on conversion best practices
3. Splits traffic between control and variants
4. Tracks conversion events (clicks, form submissions)
5. Analyzes results with statistical rigor
6. Automatically promotes winners when confidence threshold is met
7. Starts new experiments to continue improving

**The user doesn't need to do anything.** They publish their page, and it gets better over time.

### 12.2 What Can Be Tested

| Element | Test Type | Example |
|---------|-----------|---------|
| Headlines | `headline` | "Get More Leads" vs "Double Your Signups" |
| Subheadlines | `subheadline` | Different value propositions |
| CTA Button Text | `cta_text` | "Start Free Trial" vs "Get Started" vs "Try It Free" |
| CTA Button Color | `cta_color` | Primary color vs accent color |
| Section Variant | `variant` | `hero-centered` vs `hero-split-image-right` |
| Images | `image` | Different hero images |

### 12.3 Conversion Events

The AI tracks these events to measure success:

| Event Type | Description | Use Case |
|------------|-------------|----------|
| `cta_click` | User clicks a CTA button | Primary conversion metric |
| `form_submit` | User submits a Typeform | Lead generation pages |
| `scroll_to_section` | User scrolls to a specific section | Engagement measurement |
| `time_on_page` | User spends X seconds on page | Content engagement |

Default behavior: If a Typeform is embedded, `form_submit` is the primary conversion. Otherwise, `cta_click` on the primary CTA.

### 12.4 Experiment Lifecycle

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   CREATED   │────▶│   RUNNING   │────▶│  COMPLETED  │────▶│  PROMOTED   │
└─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘
                          │                    │
                          ▼                    │
                    ┌─────────────┐            │
                    │   PAUSED    │────────────┘
                    └─────────────┘
```

1. **Created**: Experiment is configured but not yet live
2. **Running**: Traffic is being split, data is being collected
3. **Paused**: Experiment temporarily stopped (user can pause/resume)
4. **Completed**: Statistical significance reached, winner identified
5. **Promoted**: Winning variant has replaced the control

### 12.5 Statistical Rigor

Experiments use Bayesian analysis to determine winners:

- **Minimum sample size**: 100 impressions per variant before analysis begins
- **Confidence threshold**: 95% probability that the winner is actually better
- **Guard rails**: Experiments auto-pause if a variant performs >50% worse (protects conversions)

The AI explains results in plain language:
> "Variant B ('Start Free Trial') outperformed the control ('Get Started') by 23%. With 2,847 impressions and 95.2% confidence, I've promoted Variant B as the new default."

### 12.6 AI Variant Generation

When creating experiments, the AI generates variants using these principles:

**Headlines:**
- Specificity: Add numbers or specific outcomes ("Double Your Signups" vs "Get More Leads")
- Urgency: Test time-sensitive language ("Start Today" vs "Get Started")
- Social proof: Test authority signals ("Join 10,000+ Users")
- Benefit focus: Test different value propositions

**CTAs:**
- Action verbs: "Start", "Get", "Try", "Claim", "Unlock"
- First person: "Start My Free Trial" vs "Start Your Free Trial"
- Reduced friction: "See Pricing" vs "Buy Now"
- Specificity: "Download the Guide" vs "Learn More"

**Variants:**
- Test simpler vs more complex layouts
- Test image-heavy vs text-focused
- Test social proof placement

### 12.7 Automation Settings

Users can configure (via chat):
- **Auto-promote**: On by default. Turn off to require manual approval.
- **Test aggressiveness**: How many concurrent experiments (1-3)
- **Optimization goal**: Primary conversion event
- **Pause testing**: Temporarily stop all experiments

Example interactions:
- "Pause all A/B tests" → Pauses experiments
- "What tests are running?" → Shows active experiments and results
- "Stop optimizing the headline" → Pauses headline experiment
- "Test more aggressively" → Increases concurrent experiments

### 12.8 Experiment Dashboard (Minimal UI)

While Spoke is voice/text-first, a lightweight read-only dashboard shows:
- Active experiments with current results
- Historical experiments and their impact
- Cumulative conversion lift since launch

This is the one "GUI" element — but it's view-only. All actions happen through chat.

### 12.9 Multi-Language Experiments

Experiments run independently per language:
- English page might test headline A vs B
- Spanish page might test headline C vs D
- Winners are promoted per-language

### 12.10 Technical Implementation

**Traffic Splitting:**
- Cookie-based visitor ID ensures consistent experience
- Traffic allocation stored in experiment config
- Edge middleware (Vercel Edge Functions) handles split before page render

**Event Tracking:**
- Lightweight JS snippet on published pages
- Events sent to `/api/events` endpoint
- Batch processing every 5 minutes for analysis

**Analysis Pipeline:**
```
Events → Aggregation (5 min) → Bayesian Analysis → Winner Detection → Auto-Promote
```

**Database Additions:**
```sql
-- Experiments
CREATE TABLE experiments (
  id UUID PRIMARY KEY,
  page_id UUID REFERENCES pages(id) ON DELETE CASCADE,
  section_id VARCHAR(100) NOT NULL,
  status VARCHAR(20) DEFAULT 'created',
  test_type VARCHAR(50) NOT NULL,
  control JSONB NOT NULL,
  variants JSONB NOT NULL,
  traffic_split JSONB NOT NULL,
  results JSONB DEFAULT '{}',
  conversion_event JSONB NOT NULL,
  auto_promote BOOLEAN DEFAULT TRUE,
  min_sample_size INTEGER DEFAULT 100,
  confidence_threshold DECIMAL DEFAULT 0.95,
  winner_id VARCHAR(100),
  winner_summary TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  started_at TIMESTAMP,
  completed_at TIMESTAMP
);

-- Conversion Events
CREATE TABLE conversion_events (
  id UUID PRIMARY KEY,
  page_id UUID REFERENCES pages(id) ON DELETE CASCADE,
  experiment_id UUID REFERENCES experiments(id) ON DELETE SET NULL,
  variant_id VARCHAR(100),
  event_type VARCHAR(50) NOT NULL,
  event_target VARCHAR(100),
  event_value DECIMAL,
  visitor_id VARCHAR(100) NOT NULL,
  session_id VARCHAR(100) NOT NULL,
  referrer TEXT,
  utm_source VARCHAR(100),
  utm_medium VARCHAR(100),
  utm_campaign VARCHAR(100),
  timestamp TIMESTAMP DEFAULT NOW()
);

-- Index for fast queries
CREATE INDEX idx_events_experiment ON conversion_events(experiment_id, variant_id);
CREATE INDEX idx_events_page ON conversion_events(page_id, timestamp);
```

---

## 13. Out of Scope (MVP)

The following are explicitly NOT included in the MVP:

| Feature | Rationale |
|---------|-----------|
| Multi-page sites | Adds significant complexity; single landing pages cover primary use cases |
| Real-time collaboration | Requires CRDT/OT, complex state sync; low priority for target users |
| Analytics dashboard (full) | Users can integrate Google Analytics manually; basic experiment dashboard is included |
| E-commerce (cart, checkout) | Different product category |
| Blogging / CMS | Different product category |
| Custom component creation | Defeats the purpose of the constrained library |
| Export to code | Hosted-only for MVP; export is future monetization lever |
| Mobile app | Web-first; responsive web works on mobile |
| Offline mode | Not a priority use case |
| Undo/Redo (granular) | Version history covers major changes; granular undo is complex |
| Complex animations | Can be added post-MVP as component variants |
| Form builder (beyond Typeform) | Typeform integration is the differentiator |
| Template gallery | Users start from scratch with AI; templates reduce differentiation |
| White-label / agency features | Adds complexity; re-evaluate post-MVP based on demand |

---

## 14. Pricing & Limits

### 14.1 Plan Tiers

| Feature | Free Trial | Starter | Growth | Scale |
|---------|------------|---------|--------|-------|
| Price | $0 (14 days) | $19/mo | $49/mo | $149/mo |
| Active Pages | 1 | 3 | 10 | Unlimited |
| AI Credits/mo | 50 | 200 | 1,000 | 5,000 |
| A/B Tests | 1 concurrent | 2 concurrent | 5 concurrent | Unlimited |
| Custom Domain | ❌ | ✅ | ✅ | ✅ |
| Asset Storage | 100 MB | 1 GB | 5 GB | 25 GB |
| Version History | 5 versions | 10 versions | 10 versions | 10 versions |
| Remove "Made with Spoke" | ❌ | ❌ | ✅ | ✅ |
| Priority Support | ❌ | ❌ | ✅ | ✅ |

### 14.2 AI Credits

AI credits are consumed by:
- Page generation (one-shot): 10 credits
- Section modification: 1 credit
- Variant generation (A/B test): 2 credits per variant
- Translation: 5 credits per language

Credits reset monthly. Unused credits do not roll over.

### 14.3 Asset Storage

- **Supported formats**: JPG, PNG, GIF, WebP, SVG, MP4, WebM
- **Max file size**: 10 MB per file
- **Storage limit**: Per plan (see above)
- **CDN delivery**: All assets served via global CDN

### 14.4 Active Page Definition

A page counts as "active" if it is:
- Published, OR
- Has received any edits in the last 30 days

Unpublished pages older than 30 days do not count toward limits.

---

## 15. Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Time to first published page | <10 minutes | Median for new users |
| Page generation success rate | >95% | % of prompts that produce valid pages |
| Accessibility score | ≥85 average | Automated audit on publish |
| User satisfaction | >4.2/5 | Post-publish survey |
| Pages published per user | >2 | Avg over first 30 days |
| Publish-to-live time | <5 seconds | P95 latency |
| A/B test participation rate | >60% | % of published pages with active experiments |
| Average conversion lift | >15% | Median improvement from A/B optimization |
| Time to first experiment result | <7 days | Median time to statistical significance |
| Auto-promote success rate | >90% | % of auto-promoted variants that maintain lift |

---

## 16. Open Questions

1. **Free trial conversion flow**: What happens when trial expires? Grace period? Data retention?
2. **Overage handling**: When users exceed AI credits, do we block, throttle, or auto-upgrade?
3. **Typeform account linking**: Do we require a Typeform account, or allow any form ID?
4. **Spam/abuse prevention**: How do we prevent bad actors from publishing malicious pages?
5. **GDPR/cookie consent**: How do we handle visitor tracking consent for A/B testing in EU?

---

## Appendix A: Example Page JSON

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "slug": "acme-landing",
  "meta": {
    "title": "Acme - The Best Dog Walking Service in Austin",
    "description": "Professional dog walking, pet sitting, and puppy training in Austin, TX.",
    "og_image": "https://assets.spoke.site/acme/og.jpg",
    "favicon": "https://assets.spoke.site/acme/favicon.ico"
  },
  "brand_kit": {
    "colors": {
      "primary": "#F59E0B",
      "secondary": "#1E40AF",
      "accent": "#10B981",
      "background": "#FFFFFF",
      "surface": "#F3F4F6",
      "text_primary": "#111827",
      "text_secondary": "#6B7280",
      "text_on_primary": "#FFFFFF"
    },
    "typography": {
      "font_heading": "Poppins",
      "font_body": "Inter",
      "base_size": 16
    },
    "logo": {
      "src": "https://assets.spoke.site/acme/logo.svg",
      "alt": "Acme Dog Walking"
    },
    "style": {
      "border_radius": "medium",
      "button_style": "solid",
      "shadow": "subtle"
    }
  },
  "sections": [
    {
      "id": "nav-1",
      "component_type": "nav",
      "variant_id": "nav-simple",
      "params": {
        "links": [
          { "label": "Services", "href": "#services" },
          { "label": "Pricing", "href": "#pricing" },
          { "label": "Contact", "href": "#contact" }
        ],
        "cta": {
          "label": "Book Now",
          "action": "typeform_popup",
          "target": "abc123"
        }
      },
      "visibility": "visible"
    },
    {
      "id": "hero-1",
      "component_type": "hero",
      "variant_id": "hero-split-image-right",
      "params": {
        "headline": "Austin's Most Trusted Dog Walkers",
        "subheadline": "Professional, reliable, and loving care for your furry family members.",
        "cta_primary": {
          "label": "Book a Meet & Greet",
          "action": "typeform_popup",
          "target": "abc123"
        },
        "cta_secondary": {
          "label": "See Pricing",
          "action": "scroll_to_section",
          "target": "#pricing"
        },
        "media": {
          "type": "image",
          "src": "https://assets.spoke.site/acme/hero-dog.jpg",
          "alt": "Happy dog on a walk"
        }
      },
      "visibility": "visible"
    },
    {
      "id": "features-1",
      "component_type": "features",
      "variant_id": "features-grid",
      "anchor_id": "services",
      "params": {
        "heading": "Our Services",
        "subheading": "Everything your pup needs, handled with care.",
        "features": [
          {
            "title": "Daily Walks",
            "description": "30 or 60-minute walks tailored to your dog's energy level.",
            "icon": "footprints"
          },
          {
            "title": "Pet Sitting",
            "description": "Overnight care in your home or ours. Your pet stays comfortable.",
            "icon": "home"
          },
          {
            "title": "Puppy Training",
            "description": "Basic obedience and socialization for puppies up to 1 year.",
            "icon": "graduation-cap"
          }
        ]
      },
      "visibility": "visible"
    },
    {
      "id": "pricing-1",
      "component_type": "pricing",
      "variant_id": "pricing-tiers",
      "anchor_id": "pricing",
      "params": {
        "heading": "Simple, Transparent Pricing",
        "plans": [
          {
            "name": "Daily Walk",
            "price": "$25",
            "price_subtext": "per 30-min walk",
            "features": ["GPS tracking", "Photo updates", "Flexible scheduling"],
            "cta_label": "Book Walks",
            "cta_action": "typeform_popup",
            "cta_target": "abc123"
          },
          {
            "name": "Pet Sitting",
            "price": "$75",
            "price_subtext": "per night",
            "features": ["24/7 care", "Feeding & meds", "Daily updates"],
            "cta_label": "Book Sitting",
            "cta_action": "typeform_popup",
            "cta_target": "abc123",
            "is_highlighted": true,
            "highlight_label": "Most Popular"
          },
          {
            "name": "Puppy Training",
            "price": "$200",
            "price_subtext": "4-week program",
            "features": ["8 sessions", "Basic commands", "Socialization"],
            "cta_label": "Enroll Now",
            "cta_action": "typeform_popup",
            "cta_target": "abc123"
          }
        ]
      },
      "visibility": "visible"
    },
    {
      "id": "cta-1",
      "component_type": "cta",
      "variant_id": "cta-centered",
      "anchor_id": "contact",
      "params": {
        "headline": "Ready to Give Your Dog the Best?",
        "subheadline": "Book a free meet & greet and see why Austin families trust us.",
        "cta_primary": {
          "label": "Get Started",
          "action": "typeform_popup",
          "target": "abc123"
        }
      },
      "visibility": "visible"
    },
    {
      "id": "footer-1",
      "component_type": "footer",
      "variant_id": "footer-simple",
      "params": {
        "copyright": "© 2026 Acme Dog Walking",
        "social_links": [
          { "platform": "instagram", "url": "https://instagram.com/acmedogs" },
          { "platform": "facebook", "url": "https://facebook.com/acmedogs" }
        ],
        "legal_links": [
          { "label": "Privacy Policy", "href": "/privacy" },
          { "label": "Terms of Service", "href": "/terms" }
        ]
      },
      "visibility": "visible"
    }
  ],
  "default_language": "en",
  "translations": {},
  "settings": {
    "published": true,
    "custom_domain": null
  },
  "created_at": "2026-01-10T10:00:00Z",
  "updated_at": "2026-01-10T12:30:00Z",
  "version": 5,
  "versions": []
}
```

---

## Appendix B: AI System Prompt (Reference)

The AI agent should be initialized with a system prompt that includes:

1. Component library schema (full type definitions)
2. Available tools and their signatures
3. Current page state (JSON)
4. Selected section ID (if any)
5. User's brand kit
6. Behavioral guidelines:
   - Be opinionated; don't offer too many choices
   - Proactively improve copy and structure
   - Always run accessibility checks after changes
   - Never output invalid component configurations
   - Use Typeform embeds whenever a form is needed

This prompt should be constructed dynamically per conversation.

---

*End of PRD*
