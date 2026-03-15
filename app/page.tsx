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

// Dolphin Mode - 10 Creative UI Concepts
const creativeConcepts = [
  {
    id: 1,
    title: "Scroll as Navigation",
    description: "Sections animate like chapters in a story",
    icon: "📜",
    color: "cyan",
    implementation: "GSAP ScrollTrigger with section pinning",
  },
  {
    id: 2,
    title: "Skill Map Interface",
    description: "Interactive node graph like skills.sh",
    icon: "🗺️",
    color: "violet",
    implementation: "React Flow or D3.js force-directed graph",
  },
  {
    id: 3,
    title: "AI-assisted UI",
    description: "User types and interface rearranges",
    icon: "🧠",
    color: "magenta",
    implementation: "Real-time DOM manipulation with state",
  },
  {
    id: 4,
    title: "Card-based micro-apps",
    description: "Each card opens a mini tool",
    icon: "🃏",
    color: "amber",
    implementation: "Modal/Drawer with independent state",
  },
  {
    id: 5,
    title: "Data-driven storytelling",
    description: "Charts animate on scroll",
    icon: "📈",
    color: "cyan",
    implementation: "Recharts/Framer Motion scroll-linked animations",
  },
  {
    id: 6,
    title: "Gesture-first mobile",
    description: "Swipe navigation instead of menus",
    icon: "👆",
    color: "violet",
    implementation: "Swiper.js or Framer Motion gestures",
  },
  {
    id: 7,
    title: "AI search panel",
    description: "Natural language search filters",
    icon: "🔍",
    color: "magenta",
    implementation: "Command palette with fuzzy search",
  },
  {
    id: 8,
    title: "Live theme switcher",
    description: "Neon / minimal / glass toggle",
    icon: "🎨",
    color: "amber",
    implementation: "CSS variables + context provider",
  },
  {
    id: 9,
    title: "Canvas mode",
    description: "User manipulates elements visually",
    icon: "🎭",
    color: "cyan",
    implementation: "HTML5 Canvas or Fabric.js",
  },
  {
    id: 10,
    title: "Interactive infographic",
    description: "Site as moving infographic",
    icon: "🎬",
    color: "violet",
    implementation: "GSAP Timeline with scroll-linked playback",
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
  const [activeTab, setActiveTab] = useState<"audience" | "dolphin">("audience");

  return (
    <main className="min-h-screen bg-[#0B0D10]">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#7B5CFF]/20 via-[#0B0D10] to-[#0B0D10]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNHoiIGZpbGw9IiM0NEZGMzMzMiBmaWxsLW9wYWNpdHk9IjAuMDUiLz48L2c+PC9zdmc+')] opacity-30" />
        
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 gradient-text">
            AI Product Builder
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 mb-4">
            10 Prompt Variations + 10 Dolphin Mode UI Concepts
          </p>
          <p className="text-zinc-500 max-w-2xl mx-auto">
            Unified workflow: Next.js + Tailwind + GSAP
          </p>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-8 px-4">
        <div className="max-w-4xl mx-auto flex gap-4 justify-center">
          <button
            onClick={() => setActiveTab("audience")}
            className={`px-6 py-3 rounded-full transition-all ${
              activeTab === "audience"
                ? "bg-violet-500/20 text-violet-400 border border-violet-400"
                : "glass text-zinc-400 hover:text-white"
            }`}
          >
            <span className="mr-2">👥</span>
            10 Prompt Variations
          </button>
          <button
            onClick={() => setActiveTab("dolphin")}
            className={`px-6 py-3 rounded-full transition-all ${
              activeTab === "dolphin"
                ? "bg-cyan-500/20 text-cyan-400 border border-cyan-400"
                : "glass text-zinc-400 hover:text-white"
            }`}
          >
            <span className="mr-2">🐬</span>
            Dolphin Mode UI
          </button>
        </div>
      </section>

      {/* 10 Prompt Variations Section */}
      {activeTab === "audience" && (
        <>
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
        </>
      )}

      {/* Dolphin Mode 10 Creative UI Concepts */}
      {activeTab === "dolphin" && (
        <>
          {/* Dolphin Mode Header */}
          <section className="py-8 px-4">
            <div className="max-w-4xl mx-auto glass rounded-2xl p-6 neon-cyan">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="text-4xl">🐬</div>
                <div className="text-center md:text-left">
                  <h2 className="text-2xl font-bold text-white mb-2">Dolphin Mode — 10 Creative UI Concepts</h2>
                  <p className="text-zinc-400">
                    Curious, playful, inventive — interfaces that surprise and delight
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Creative Concepts Grid */}
          <section className="py-16 px-4">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {creativeConcepts.map((concept) => (
                <button
                  key={concept.id}
                  onClick={() => setSelected(selected === concept.id ? null : concept.id)}
                  className={`glass rounded-2xl p-6 text-left transition-all duration-300 hover:scale-[1.02] ${colorMap[concept.color]} ${
                    selected === concept.id ? "scale-[1.02]" : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-3xl">{concept.icon}</span>
                    <span className="text-xs text-zinc-500">#{concept.id}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{concept.title}</h3>
                  <p className="text-sm text-zinc-400 mb-4">{concept.description}</p>
                  
                  {selected === concept.id && (
                    <div className="space-y-3 pt-4 border-t border-white/10 animate-fade-in">
                      <p className="text-xs text-zinc-500 uppercase tracking-wider">Implementation</p>
                      <p className="text-sm font-mono text-cyan-400">{concept.implementation}</p>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </section>

          {/* Integration Example */}
          <section className="py-8 px-4">
            <div className="max-w-4xl mx-auto glass rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-4 text-center">Integration Example</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass rounded-xl p-4">
                  <h4 className="font-bold mb-2">Prompt Template</h4>
                  <pre className="text-xs text-zinc-400 overflow-x-auto">
{`// Scroll as Navigation + AI Search
"Create a landing page with scroll-triggered 
chapter sections. Add an AI search panel 
that filters content in real-time as user types."`}
                  </pre>
                </div>
                <div className="glass rounded-xl p-4">
                  <h4 className="font-bold mb-2">Stack</h4>
                  <ul className="text-sm text-zinc-400 space-y-1">
                    <li>• Next.js 14 App Router</li>
                    <li>• Tailwind CSS</li>
                    <li>• GSAP ScrollTrigger</li>
                    <li>• CMDR (command palette)</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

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
