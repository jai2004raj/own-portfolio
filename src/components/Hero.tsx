import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Terminal, Sparkles, Database, Layers, Cloud, Copy, Check } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const CODE_SNIPPETS = {
  neuralnexus: `// NeuralNexus — Gateways 2026 Finalist
const neuralNexus = {
  role: "Team Leader & Full-Stack Developer",
  event: "Christ University 24-Hour International Hackathon",
  dates: "Sept 30 – Oct 1, 2026",
  scope: [
    "End-to-End Full-Stack Integration",
    "24-Hour Sprint Management",
    "Conceptual Prototype -> Grand Finals"
  ],
  outcome: "Grand Finalist"
};`,
  flexfit: `// FlexFit Studio — i12 HR Drive Hackathon
const flexFitStudio = {
  role: "Team Leader & Core Architect",
  event: "i12 HR Drive Hybrid Hackathon (Aug 1 – Aug 15, 2026)",
  focus: [
    "Cross-Functional Team Coordination",
    "Feature Workflow Design",
    "Responsive Interface Delivery"
  ],
  standing: "Top-20 Teams"
};`,
  fullstack: `// Core Engineering Profile
const developer = {
  name: "${PERSONAL_INFO.name}",
  education: "MCA @ Dayananda Sagar (CGPA: 8.0 / 10.0)",
  stack: ["React.js", "Node.js", "Express.js", "MySQL", "MongoDB"],
  cloud: ["Microsoft Azure", "Vercel", "GitHub"],
  readyForRoles: true
};`
};

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'neuralnexus' | 'flexfit' | 'fullstack'>('neuralnexus');
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(CODE_SNIPPETS[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-start space-y-6 text-left"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-dark-800/90 border border-emerald-500/20 text-emerald-400 text-xs font-medium backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.1)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>{PERSONAL_INFO.status}</span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-heading tracking-tight text-white leading-tight">
                Hi, I'm <span className="gradient-text-accent">{PERSONAL_INFO.name}</span>
              </h1>
              <p className="text-xl sm:text-2xl font-medium text-gray-300 font-heading">
                {PERSONAL_INFO.role}
              </p>
            </div>

            {/* Introduction */}
            <p className="text-base sm:text-lg text-gray-400 max-w-2xl leading-relaxed font-sans">
              Driven Master of Computer Applications (MCA) scholar with a strong foundation in full-stack development, database architecture, and cloud platforms. Proven track record of leading teams to grand finals and Top-20 standings in competitive hackathons.
            </p>

            {/* Call To Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, '#contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-primary to-brand-accent text-white font-semibold text-sm shadow-lg shadow-brand-primary/25 hover:shadow-brand-primary/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Key Highlights Bar */}
            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-white/[0.06] w-full text-xs text-gray-400">
              <div className="flex flex-wrap items-center gap-4 text-gray-500 font-mono text-[11px]">
                <span className="flex items-center gap-1.5"><Layers className="w-3.5 h-3.5 text-brand-accent" /> React / Node / Express</span>
                <span className="flex items-center gap-1.5"><Database className="w-3.5 h-3.5 text-brand-primary" /> MySQL / MongoDB</span>
                <span className="flex items-center gap-1.5"><Cloud className="w-3.5 h-3.5 text-emerald-400" /> Azure & Vercel</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Code Workspace Widget */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 w-full"
          >
            <div className="relative rounded-2xl glass-panel shadow-2xl shadow-brand-primary/10 overflow-hidden border border-white/10 group">
              {/* Terminal Window Top Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-dark-800/90 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-gray-400 flex items-center gap-1">
                    <Terminal className="w-3.5 h-3.5 text-brand-accent" /> workspace:~/portfolio
                  </span>
                </div>
                <button
                  onClick={handleCopyCode}
                  className="p-1.5 rounded-md hover:bg-white/[0.08] text-gray-400 hover:text-white transition-colors"
                  title="Copy Code"
                  aria-label="Copy code snippet"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Code Tabs */}
              <div className="flex items-center border-b border-white/[0.06] bg-dark-900/60 px-2 overflow-x-auto">
                <button
                  onClick={() => setActiveTab('neuralnexus')}
                  className={`px-3 py-2 text-xs font-mono flex items-center gap-1.5 border-b-2 transition-all whitespace-nowrap ${
                    activeTab === 'neuralnexus'
                      ? 'border-brand-accent text-brand-accent bg-white/[0.02]'
                      : 'border-transparent text-gray-400 hover:text-gray-200'
                  }`}
                >
                  <Sparkles className="w-3 h-3 text-brand-accent" /> NeuralNexus.ts
                </button>
                <button
                  onClick={() => setActiveTab('flexfit')}
                  className={`px-3 py-2 text-xs font-mono flex items-center gap-1.5 border-b-2 transition-all whitespace-nowrap ${
                    activeTab === 'flexfit'
                      ? 'border-emerald-400 text-emerald-400 bg-white/[0.02]'
                      : 'border-transparent text-gray-400 hover:text-gray-200'
                  }`}
                >
                  <Cloud className="w-3 h-3 text-emerald-400" /> FlexFit.ts
                </button>
                <button
                  onClick={() => setActiveTab('fullstack')}
                  className={`px-3 py-2 text-xs font-mono flex items-center gap-1.5 border-b-2 transition-all whitespace-nowrap ${
                    activeTab === 'fullstack'
                      ? 'border-brand-primary text-brand-primary bg-white/[0.02]'
                      : 'border-transparent text-gray-400 hover:text-gray-200'
                  }`}
                >
                  <Layers className="w-3 h-3 text-brand-primary" /> Architecture.ts
                </button>
              </div>

              {/* Code Content Area */}
              <div className="p-4 sm:p-5 bg-dark-900/90 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto text-gray-300 min-h-[260px]">
                <pre className="text-left">
                  <code>{CODE_SNIPPETS[activeTab]}</code>
                </pre>
              </div>

              {/* Terminal Footer Status */}
              <div className="px-4 py-2 bg-dark-800/80 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-gray-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Compiled with 0 errors
                </span>
                <span>UTF-8 | Node.js v20</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
