import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Building } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const experiences = PORTFOLIO_DATA.experiences;

  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-purple-500/30 text-xs font-semibold text-purple-400 uppercase tracking-widest">
            <Briefcase className="w-3.5 h-3.5 text-purple-400" />
            <span>Professional Track</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Work <span className="gradient-text-blue-purple">Experience</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Hands-on industrial engineering experience building production AI Agents, RAG systems, and LLM applications.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Vertical Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Central Connecting Glow Line */}
          <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 -translate-x-1/2 w-1 bg-gradient-to-b from-blue-600 via-purple-600 to-cyan-500 rounded-full opacity-40" />

          <div className="space-y-16">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.2 }}
                  className={`relative flex flex-col sm:flex-row items-center ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Node Icon */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#0B1120] stroke-blue-400 border-2 border-blue-500 shadow-glow-blue flex items-center justify-center z-20">
                    <Building className="w-4 h-4 text-cyan-400" />
                  </div>

                  {/* Card Container */}
                  <div className={`w-full sm:w-[calc(50%-2.5rem)] pl-12 sm:pl-0 ${isEven ? 'sm:pr-6' : 'sm:pl-6'}`}>
                    <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 glass-panel-hover relative overflow-hidden group">
                      
                      {/* Current Role Active Badge */}
                      {exp.isCurrent && (
                        <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/40 text-[11px] font-bold text-blue-300">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                          Active Role
                        </div>
                      )}

                      {/* Position & Company */}
                      <div className="space-y-2">
                        <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest font-semibold">
                          {exp.company}
                        </div>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-blue-300 transition-colors">
                          {exp.position}
                        </h3>

                        {/* Meta Info Pills */}
                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 pt-1">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-purple-400" />
                            {exp.duration} ({exp.period})
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-blue-400" />
                            {exp.mode}
                          </span>
                        </div>
                      </div>

                      {/* Responsibilities Bullet Points */}
                      <div className="mt-6 space-y-2.5 border-t border-white/10 pt-4">
                        <h4 className="text-xs font-mono text-slate-400 uppercase font-bold tracking-wider">
                          Key Responsibilities &amp; Deliverables
                        </h4>
                        <ul className="space-y-2">
                          {exp.responsibilities.map((resp, rIdx) => (
                            <li key={rIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                              <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech Stack Pills */}
                      <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                        {exp.technologies.map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium text-blue-300 bg-blue-950/40 border border-blue-500/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
