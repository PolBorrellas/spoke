# Spoke - AI Landing Page Builder

**Build professional landing pages with AI. No design skills required.**

## What Is This?

Spoke is an AI-powered landing page builder where you interact through text instead of clicking around a GUI. The AI handles all design decisions using a curated component library, so every output looks professional.

Key features:
- ✨ Natural language page building
- 🎨 Pre-designed, professional components
- 🧪 Autonomous A/B testing (optimizes while you sleep)
- 📱 Fully responsive
- ⚡ Built on Next.js + TypeScript

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp env.example .env.local
   ```
   Then add your Anthropic API key to `.env.local`:
   ```
   ANTHROPIC_API_KEY=sk-ant-your-key-here
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open the demo:**
   - Homepage: http://localhost:3000
   - Demo editor: http://localhost:3000/demo

## Project Structure

```
spoke/
├── app/                    # Next.js pages
│   ├── demo/              # Demo editor page
│   └── editor/[id]/       # Main editor (coming soon)
├── components/
│   ├── canvas/            # Canvas preview system
│   ├── chat/              # AI chat interface (coming soon)
│   └── sections/          # All landing page components
│       ├── Hero.tsx
│       ├── Features.tsx
│       ├── Pricing.tsx
│       ├── CTA.tsx
│       ├── Nav.tsx
│       └── Footer.tsx
├── lib/
│   ├── types/             # TypeScript definitions
│   ├── utils/             # Utility functions
│   ├── ai/                # AI agent (coming soon)
│   └── data/              # Demo data
└── spoke-prd.md           # Full product spec
```

## What's Working Now

✅ Component library (Hero, Features, Pricing, CTA, Nav, Footer)
✅ Canvas preview system
✅ Brand Kit theming
✅ Demo page with example content

## What's Next

🚧 Chat interface with AI agent
🚧 Database integration (PostgreSQL)
🚧 AI-powered page generation
🚧 A/B testing system
🚧 Typeform integration
🚧 Publish flow

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **AI:** Claude API (Anthropic)
- **Database:** PostgreSQL (coming soon)
- **Icons:** Lucide React
- **State:** Zustand

## Documentation

See [spoke-prd.md](./spoke-prd.md) for the complete product requirements document.
