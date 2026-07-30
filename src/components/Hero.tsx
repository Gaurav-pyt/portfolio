import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Sparkles, Bot, Code, Cpu, Database, ChevronDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const titles = PORTFOLIO_DATA.personalInfo.titles;
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullText = titles[titleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentFullText.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentFullText.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentFullText.substring(0, displayText.length - 1));
        if (displayText.length - 1 === 0) {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIndex, titles]);

  const floatingBadges = [
    { text: 'AI Agents', color: 'from-blue-500/20 to-cyan-500/20 stroke-blue-400' },
    { text: 'LangGraph', color: 'from-purple-500/20 to-violet-500/20 stroke-purple-400' },
    { text: 'LangChain', color: 'from-emerald-500/20 to-teal-500/20 stroke-emerald-400' },
    { text: 'RAG Pipeline', color: 'from-indigo-500/20 to-blue-500/20 stroke-indigo-400' },
    { text: 'OpenAI API', color: 'from-pink-500/20 to-purple-500/20 stroke-pink-400' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Glow background blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Main Hero Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 text-center lg:text-left space-y-6"
          >
            {/* Top Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel border border-blue-500/30 text-xs font-semibold text-blue-300">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
              </span>
              <span>Available for AI Agent &amp; Full Stack Engineer Roles</span>
            </div>

            {/* Name */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white">
              Hi, I'm{' '}
              <span className="gradient-text-blue-purple drop-shadow-sm">
                {PORTFOLIO_DATA.personalInfo.name}
              </span>
            </h1>

            {/* Animated Typing Title */}
            <div className="h-12 flex items-center justify-center lg:justify-start">
              <span className="text-xl sm:text-3xl font-bold text-slate-300 font-mono flex items-center gap-2">
                <Bot className="w-7 h-7 text-purple-400 inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  {displayText}
                </span>
                <span className="blinking-cursor text-blue-400 font-normal">|</span>
              </span>
            </div>

            {/* Hero Description */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {PORTFOLIO_DATA.personalInfo.bio}
            </p>

            {/* Floating Tech Badges Pills */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start pt-2">
              {floatingBadges.map((badge, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg text-xs font-mono font-medium text-slate-200 bg-slate-900/60 border border-white/10 hover:border-blue-400/50 hover:bg-slate-800 transition-all cursor-default"
                >
                  ⚡ {badge.text}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              {/* View Projects Button */}
              <a
                href="#projects"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-500 hover:to-purple-500 shadow-glow-blue hover:shadow-glow-purple transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Download Resume Button */}
              <button
                onClick={onOpenResume}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/60 hover:border-blue-400/50 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4 text-blue-400" />
                <span>Download Resume</span>
              </button>

              {/* Contact Me Button */}
              <a
                href="#contact"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-300 hover:text-white glass-panel hover:bg-slate-800/80 border border-white/10 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4 text-purple-400" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Key Metric Cards Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10">
              {PORTFOLIO_DATA.stats.map((stat, idx) => (
                <div key={idx} className="glass-panel p-3.5 rounded-xl border border-white/5 text-center lg:text-left">
                  <div className="text-2xl font-extrabold text-white font-mono flex items-center justify-center lg:justify-start">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                      {stat.value}
                    </span>
                    <span>{stat.suffix}</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

          </motion.div>

          {/* Right Column: Interactive AI Architecture Node Graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-md aspect-square rounded-3xl glass-panel p-6 border border-white/10 shadow-2xl flex flex-col justify-between overflow-hidden group">
              {/* Background glowing circle */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-purple-600/10 to-transparent rounded-3xl" />

              {/* Header Bar of Node Window */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 relative z-10">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                </div>
                <span className="text-xs font-mono text-purple-400 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" />
                  LangGraph Agentic Mesh
                </span>
              </div>

              {/* Graphic Center Animation Nodes */}
              <div className="relative py-8 flex flex-col items-center justify-center gap-6 relative z-10">
                
                {/* Central AI Core Node */}
                <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 p-0.5 shadow-glow-purple animate-float">
                  <div className="w-full h-full bg-[#0B1120] rounded-[15px] flex flex-col items-center justify-center gap-1">
                    <Bot className="w-8 h-8 text-cyan-400 animate-pulse" />
                    <span className="text-[10px] font-mono text-slate-200 font-bold">LLM Core</span>
                  </div>
                </div>

                {/* Orbiting Nodes */}
                <div className="grid grid-cols-2 gap-4 w-full">
                  <div className="p-3 rounded-xl bg-slate-900/90 border border-blue-500/30 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">LangChain</div>
                      <div className="text-[10px] text-slate-400 font-mono">Agent Chains</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/90 border border-purple-500/30 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
                      <Code className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">LangGraph</div>
                      <div className="text-[10px] text-slate-400 font-mono">Cyclic Graphs</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/90 border border-cyan-500/30 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400">
                      <Database className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">RAG Engine</div>
                      <div className="text-[10px] text-slate-400 font-mono">Vector DB</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/90 border border-emerald-500/30 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                      <Cpu className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">Full Stack</div>
                      <div className="text-[10px] text-slate-400 font-mono">React + Node</div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Footer Terminal status snippet */}
              <div className="p-3 rounded-xl bg-black/60 border border-white/10 font-mono text-[11px] text-emerald-400 flex items-center justify-between relative z-10">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>Agent State: Operational</span>
                </div>
                <span className="text-slate-500 text-[10px]">Scalezix Intern</span>
              </div>

            </div>
          </motion.div>

        </div>

        {/* Scroll down indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mt-12 flex justify-center"
        >
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-xs font-mono text-slate-400 hover:text-blue-400 transition-colors"
          >
            <span>SCROLL TO EXPLORE</span>
            <ChevronDown className="w-4 h-4" />
          </a>
        </motion.div>

      </div>
    </section>
  );
};
