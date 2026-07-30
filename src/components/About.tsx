import React from 'react';
import { motion } from 'framer-motion';
import { User, Sparkles, Building2, GraduationCap, Code2, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const About: React.FC = () => {
  const highlights = [
    {
      icon: Building2,
      title: "Scalezix Ventures LLP",
      subtitle: "AI Agentic Development Intern",
      period: "Current Role • 45 Days",
      color: "border-blue-500/40 bg-blue-950/20 text-blue-400",
    },
    {
      icon: Cpu,
      title: "InternsElite AI Alum",
      subtitle: "Artificial Intelligence Intern",
      period: "June 2025 – August 2025",
      color: "border-purple-500/40 bg-purple-950/20 text-purple-400",
    },
    {
      icon: GraduationCap,
      title: "Uttaranchal University",
      subtitle: "B.Tech Computer Science Eng.",
      period: "Dehradun, India",
      color: "border-cyan-500/40 bg-cyan-950/20 text-cyan-400",
    },
  ];

  const focusPillars = [
    { name: "AI Agents & LangGraph", desc: "Building stateful, reasoning multi-agent workflows" },
    { name: "RAG & Vector Search", desc: "Enterprise knowledge retrieval with Pinecone/Chroma" },
    { name: "Full Stack Development", desc: "Modern React web apps, Node.js REST APIs, MongoDB/MySQL" },
    { name: "Prompt Engineering", desc: "Optimized LLM prompts for consistent JSON & structural output" },
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-blue-500/30 text-xs font-semibold text-blue-400 uppercase tracking-widest">
            <User className="w-3.5 h-3.5 text-blue-400" />
            <span>Discover My Journey</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            About <span className="gradient-text-blue-purple">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Glass Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-3xl border border-white/10 relative overflow-hidden shadow-2xl space-y-6"
          >
            {/* Glowing gradient background hint */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="p-3 rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Gaurav Hooda</h3>
                <p className="text-xs text-cyan-400 font-mono">B.Tech CSE Student &amp; AI Developer</p>
              </div>
            </div>

            {/* Paragraph 1 */}
            <p className="text-slate-300 leading-relaxed text-base">
              I am a passionate Computer Science Engineering student at{' '}
              <span className="text-blue-400 font-semibold">Uttaranchal University</span> with strong interests in
              Artificial Intelligence, AI Agents, Intelligent Automation, and Full Stack Development.
            </p>

            {/* Paragraph 2 */}
            <p className="text-slate-300 leading-relaxed text-base">
              Currently working as an{' '}
              <span className="text-purple-400 font-semibold">AI Agentic Development Intern at Scalezix Ventures LLP</span>{' '}
              where I build AI Agents, Retrieval-Augmented Generation (RAG) systems, LLM-powered applications, automation workflows, and intelligent software solutions.
            </p>

            {/* Paragraph 3 */}
            <p className="text-slate-300 leading-relaxed text-base">
              Previously completed an <span className="text-cyan-400 font-semibold">Artificial Intelligence Internship at InternsElite</span> involving industrial training, live AI projects, and internship certification.
            </p>

            {/* Paragraph 4 */}
            <p className="text-slate-300 leading-relaxed text-base">
              I enjoy solving real-world problems through software development while continuously learning emerging AI technologies.
            </p>

            {/* Key Pillars List */}
            <div className="pt-4 border-t border-white/10">
              <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-4">
                Core Specialization Focus
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {focusPillars.map((pillar, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-200">{pillar.name}</div>
                      <div className="text-[11px] text-slate-400">{pillar.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>

          {/* Right Column: Cards & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 space-y-4"
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Code2 className="w-5 h-5 text-blue-400" />
              Quick Snapshot
            </h3>

            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className={`glass-panel p-6 rounded-2xl border ${item.color} transition-all duration-300 hover:scale-[1.02] shadow-lg`}
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3.5 rounded-xl bg-slate-900/80 border border-white/10">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-mono font-semibold text-slate-400">{item.period}</div>
                      <h4 className="text-base font-bold text-white mt-0.5">{item.title}</h4>
                      <p className="text-xs text-slate-300 font-medium">{item.subtitle}</p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Interactive Resume Launcher Card */}
            <div className="glass-panel p-6 rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-950/40 via-purple-950/20 to-slate-900 flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-white">Looking for Full Profile Details?</div>
                <div className="text-xs text-slate-400 mt-0.5">Explore Gaurav's structured resume &amp; metrics</div>
              </div>
              <a
                href="#contact"
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-glow-blue transition-all flex items-center gap-1.5"
              >
                <span>Let's Talk</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
