import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Bot, Code2, Layout, Server, Database, Wrench } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const iconMap: Record<string, React.ReactNode> = {
    'Bot': <Bot className="w-5 h-5 text-purple-400" />,
    'Code2': <Code2 className="w-5 h-5 text-blue-400" />,
    'Layout': <Layout className="w-5 h-5 text-cyan-400" />,
    'Server': <Server className="w-5 h-5 text-emerald-400" />,
    'Database': <Database className="w-5 h-5 text-amber-400" />,
    'Wrench': <Wrench className="w-5 h-5 text-pink-400" />,
  };

  const categories = ['All', ...PORTFOLIO_DATA.skills.map((s) => s.category)];

  const filteredCategories = selectedCategory === 'All'
    ? PORTFOLIO_DATA.skills
    : PORTFOLIO_DATA.skills.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-blue-500/30 text-xs font-semibold text-blue-400 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Technical Mastery</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Skills &amp; <span className="gradient-text-blue-purple">Technologies</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Specialized toolkit spanning AI Agentic Frameworks, Full Stack Web Engineering, and Enterprise Databases.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-glow-blue'
                    : 'glass-panel text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredCategories.map((catGroup, idx) => (
              <div
                key={idx}
                className="glass-panel p-6 sm:p-7 rounded-3xl border border-white/10 glass-panel-hover flex flex-col justify-between"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-5">
                  <div className="p-2.5 rounded-xl bg-slate-900/90 border border-white/10">
                    {iconMap[catGroup.iconName] || <Sparkles className="w-5 h-5 text-blue-400" />}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{catGroup.category}</h3>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {catGroup.skills.length} Skills
                    </span>
                  </div>
                </div>

                {/* Skill List with Animated Progress Bars */}
                <div className="space-y-4">
                  {catGroup.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                          {skill.highlighted && <span className="text-blue-400 font-bold">⚡</span>}
                          {skill.name}
                        </span>
                        <span className="font-mono text-purple-400 font-bold">{skill.level}%</span>
                      </div>

                      <div className="h-2 w-full bg-slate-900/80 rounded-full overflow-hidden p-0.5 border border-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: sIdx * 0.05 }}
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 shadow-glow-blue"
                        />
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            ))}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
