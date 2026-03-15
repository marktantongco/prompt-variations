# 10 Prompt Variations by Audience

A unified interactive web app showcasing all 10 prompt variations for AI-powered web generation.

## Unified Workflow: AI PRODUCT BUILDER

The **AI PRODUCT BUILDER** serves as the foundation that can absorb all other variations:

```
AI PRODUCT BUILDER = Next.js + Tailwind + GSAP
                    ↑        ↑       ↑
         Framework  │   Styling  Animation
         Foundation│   System    System
```

## 10 Audience Variations

| # | Audience | Style | Use Case |
|---|----------|-------|----------|
| 1 | DEVELOPER | Code-focused, terminal aesthetic | Full code generation |
| 2 | PRODUCT DESIGNER | Clean, systematic | Design rationale |
| 3 | STARTUP FOUNDER | Premium, bold | MVP, startup |
| 4 | INTERACTIVE INFOGRAPHIC | Data viz, charts | Visual storytelling |
| 5 | GEN-Z UI | Neon, dark-mode, card-based | Modern apps |
| 6 | **AI PRODUCT BUILDER** | Tech-forward, futuristic | **Unified foundation** |
| 7 | NO-CODE FRIENDLY | Simple, drag-drop | Low-code tools |
| 8 | EDUCATIONAL DEMO | Tutorial-style | Learning platforms |
| 9 | PORTFOLIO | Minimal, elegant | Showcase sites |
| 10 | EXPERIMENTAL CREATIVE | Bold, scroll triggers | Innovation |

## Unified Implementation

Each variation can be implemented with the unified workflow:

```typescript
// Unified prompt template
const unifiedPrompt = {
  role: "AI Product Builder",
  stack: {
    framework: "Next.js 14 App Router",
    styling: "Tailwind CSS", 
    animation: "GSAP"
  },
  incorporate: {
    developer: (prompt) => `${prompt} - Full code generation`,
    productDesigner: (prompt) => `${prompt} - Design rationale`,
    startupFounder: (prompt) => `${prompt} - Startup-ready`,
    genZ: (prompt) => `${prompt} - Neon, dark-mode`,
    // ... all variations
  }
}
```

## Deployment

- **GitHub:** https://github.com/marktantongco/prompt-variations
- **Vercel:** https://prompt-variations.vercel.app

## Tech Stack

- Next.js 14
- Tailwind CSS
- GSAP
- Framer Motion
