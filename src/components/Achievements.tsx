import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Briefcase, Sparkles, Cpu, Database, GraduationCap, Check } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Achievements: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    'Award': <Award className="w-6 h-6 text-amber-400" />,
    'Briefcase': <Briefcase className="w-6 h-6 text-blue-400" />,
    'Sparkles': <Sparkles className="w-6 h-6 text-purple-400" />,
    'Cpu': <Cpu className="w-6 h-6 text-cyan-400" />,
    'Database': <Database className="w-6 h-6 text-emerald-400" />,
    'GraduationCap': <GraduationCap className="w-6 h-6 text-pink-400" />,
  };

  return (
    <section id="achievements" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-amber-500/30 text-xs font-semibold text-amber-400 uppercase tracking-widest">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Milestones &amp; Track Record</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Key <span className="gradient-text-blue-purple">Achievements</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Recognized accomplishments in Artificial Intelligence, Agentic Workflows, and Software Engineering.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Grid of Achievement Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.achievements.map((ach, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-6 sm:p-7 rounded-3xl border border-white/10 glass-panel-hover flex items-start gap-4 group"
            >
              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-white/10 shrink-0 group-hover:scale-110 transition-transform">
                {iconMap[ach.icon] || <Check className="w-6 h-6 text-blue-400" />}
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-bold text-white group-hover:text-blue-300 transition-colors">
                  {ach.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {ach.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
