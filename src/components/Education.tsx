import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, BookOpen, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Education: React.FC = () => {
  const edu = PORTFOLIO_DATA.education;

  return (
    <section id="education" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-xs font-semibold text-cyan-400 uppercase tracking-widest">
            <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Education <span className="gradient-text-blue-purple">Timeline</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Animated Card Layout */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 relative overflow-hidden shadow-2xl space-y-8"
          >
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

            {/* Main Title Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div className="flex items-center gap-4">
                <div className="p-4 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 text-white shadow-glow-blue">
                  <GraduationCap className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Degree &amp; Branch</div>
                  <h3 className="text-2xl font-extrabold text-white">{edu.degree}</h3>
                  <p className="text-base text-blue-400 font-semibold">{edu.branch}</p>
                </div>
              </div>

              <div className="flex flex-col sm:items-end text-xs text-slate-400 font-mono space-y-1">
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-white/10 text-slate-200">
                  <Calendar className="w-3.5 h-3.5 text-purple-400" />
                  {edu.period}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-400" />
                  Uttaranchal University, Dehradun
                </span>
              </div>
            </div>

            {/* University Name Highlight */}
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-blue-500/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-blue-400" />
                <div>
                  <div className="text-sm font-bold text-white">{edu.institution}</div>
                  <div className="text-xs text-slate-400">NAAC A+ Accredited University</div>
                </div>
              </div>
              <span className="px-3 py-1 rounded-lg text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/30">
                Verified Candidate
              </span>
            </div>

            {/* Description */}
            <p className="text-slate-300 leading-relaxed text-base">
              {edu.description}
            </p>

            {/* Academic Focus Bullet Points */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-mono text-slate-400 uppercase font-bold tracking-wider">
                Key Academic Highlights
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {edu.highlights.map((highlight, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-900/40 border border-white/5 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-300 font-medium">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
};
