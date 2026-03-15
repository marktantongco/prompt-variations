"use client";

import { useState } from "react";

const audiences = [
  {
    id: 1,
    title: "DEVELOPER",
    description: "Generate full Next.js + Tailwind + Framer Motion project",
    icon: "⚡",
    color: "cyan",
    style: "Code-focused, terminal aesthetic, monospace fonts",
    features: ["Full code generation", "TypeScript support", "Component libraries"],
  },
  {
    id: 2,
    title: "PRODUCT DESIGNER",
    description: "Design ultra-modern interactive web app with design rationale",
    icon: "🎨",
    color: "violet",
    style: "Clean, systematic, design tokens visible",
    features: ["Design system", "Component specs", "Design rationale"],
  },
  {
    id: 3,
    title: "STARTUP FOUNDER",
    description: "Create startup-ready premium mobile-first interface",
    icon: "🚀",
    color: "amber",
    style: "Premium, bold, conversion-focused",
    features: ["MVP ready", "Mobile-first", "Conversion optimized"],
  },
  {
    id: 4,
    title: "INTERACTIVE INFOGRAPHIC",
    description: "Dynamic infographic with scroll interactions",
    icon: "📊",
    color: "cyan",
    style: "Data visualization, charts, dynamic",
    features: ["Scroll animations", "Data viz", "Interactive charts"],
  },
  {
    id: 5,
    title: "GEN-Z UI",
    description: "Neon gradients, animated typography, card-based, dark-mode",
    icon: "✨",
    color: "magenta",
    style: "Neon, dark-mode, card-based, animated",
    features: ["Neon gradients", "Dark mode", "Animated type"],
  },
  {
    id: 6,
    title: "AI PRODUCT BUILDER",
    description: "Complete app with Next.js + Tailwind + GSAP",
    icon: "🤖",
    color: "violet",
    style: "Tech-forward, AI-themed, futuristic - UNIFIED FOUNDATION",
    features: ["Next.js + Tailwind + GSAP", "Scroll triggers", "Timeline animations"],
  },
  {
    id: 7,
    title: "NO-CODE FRIENDLY",
    description: "Concept implementable in low-code tools",
    icon: "🧩",
    color: "amber",
    style: "Simple, drag-drop visual, friendly",
    features: ["Low-code ready", "Visual components", "Easy to modify"],
  },
  {
    id: 8,
    title: "EDUCATIONAL DEMO",
    description: "Demo that teaches through visual interaction",
    icon: "📚",
    color: "cyan",
    style: "Tutorial-style, step indicators, guided",
    features: ["Step guides", "Interactive tutorials", "Learning paths"],
  },
  {
    id: 9,
    title: "PORTFOLIO",
    description: "Ultra-modern minimal with smooth transitions",
    icon: "💎",
    color: "magenta",
    style: "Minimal, elegant, smooth transitions",
    features: ["Minimal design", "Smooth animations", "Showcase focused"],
  },
  {
    id: 10,
    title: "EXPERIMENTAL CREATIVE",
    description: "Bold Gen-Z, scroll triggers, dark mode default",
    icon: "🎮",
    color: "violet",
    style: "Bold, chaotic, artistic, scroll triggers",
    features: ["Bold visuals", "Scroll triggers", "Experimental"],
  },
];

const colorMap: Record<string, string> = {
  cyan: "text-cyan-400 border-cyan-400/30 hover:border-cyan-400 neon-cyan",
  violet: "text-violet-400 border-violet-400/30 hover:border-violet-400 neon-violet",
  magenta: "text-pink-400 border-pink-400/30 hover:border-pink-400 neon-magenta",
  amber: "text-amber-400 border-amber-400/30 hover:border-amber-400 neon-amber",
};

export default function Home() {
  const [selected, setSelected] = useState<number | null>(6);

  return (
    <main className="min-h-screen bg-[#0B0D10]">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#7B5CFF]/20 via-[#0B0D10] to-[#0B0D10]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNHoiIGZpbGw9IiM0NEZGMzMzIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz48L2c+PC9zdmc+')] opacity-30" />
        
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 gradient-text">
            10 Prompt Variations
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 mb-8">
            Unified by <span className="text-violet-400 font-semibold">AI PRODUCT BUILDER</span>
          </p>
          <p className="text-zinc-500 max-w-2xl mx-auto">
            Next.js + Tailwind + GSAP as the foundation that absorbs all variations
          </p>
        </div>
      </section>

      {/* Unified Badge */}
      <section className="py-8 px-4">
        <div className="max-w-4xl mx-auto glass rounded-2xl p-6 neon-violet">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="text-4xl">🤖</div>
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-bold text-white mb-2">AI PRODUCT BUILDER — Unified Foundation</h2>
              <p className="text-zinc-400">
                Next.js + Tailwind + GSAP can absorb all 10 variations into one extensible workflow
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cards Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((audience) => (
            <button
              key={audience.id}
              onClick={() => setSelected(selected === audience.id ? null : audience.id)}
              className={`glass rounded-2xl p-6 text-left transition-all duration-300 hover:scale-[1.02] ${colorMap[audience.color]} ${
                selected === audience.id ? "scale-[1.02]" : "opacity-70 hover:opacity-100"
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-3xl">{audience.icon}</span>
                {audience.id === 6 && (
                  <span className="px-2 py-1 text-xs font-bold bg-violet-500/20 text-violet-400 rounded-full">
                    UNIFIED
                  </span>
                )}
              </div>
              <h3 className="text-xl font-bold mb-2">{audience.title}</h3>
              <p className="text-sm text-zinc-400 mb-4">{audience.description}</p>
              
              {selected === audience.id && (
                <div className="space-y-3 pt-4 border-t border-white/10 animate-fade-in">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider">Style</p>
                  <p className="text-sm">{audience.style}</p>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider">Features</p>
                  <ul className="space-y-1">
                    {audience.features.map((feature, i) => (
                      <li key={i} className="text-sm text-zinc-300 flex items-center gap-2">
                        <span className="w-1 h-1 bg-current rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center">
        <p className="text-zinc-500">
          Built with Next.js + Tailwind + GSAP • 
          <a href="https://github.com/marktantongco" className="text-violet-400 hover:underline ml-1">
            @marktantongco
          </a>
        </p>
      </footer>
    </main>
  );
}
