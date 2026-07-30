import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Layers, CheckCircle, X, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';

export const Projects: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const filters = ['All', 'AI & Agents', 'Full Stack', 'Database / Java'];

  const filteredProjects = selectedFilter === 'All'
    ? PORTFOLIO_DATA.projects
    : PORTFOLIO_DATA.projects.filter((p) => p.category === selectedFilter);

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-purple-500/30 text-xs font-semibold text-purple-400 uppercase tracking-widest">
            <Code className="w-3.5 h-3.5 text-purple-400" />
            <span>Featured Innovations</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Featured <span className="gradient-text-blue-purple">Projects</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Intelligent platforms, AI agentic state machines, and enterprise full-stack solutions built by Gaurav Hooda.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filters.map((filter) => {
            const isActive = selectedFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-glow-blue'
                    : 'glass-panel text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-panel rounded-3xl border border-white/10 overflow-hidden glass-panel-hover flex flex-col justify-between group"
              >
                {/* Image Box with Overlay */}
                <div className="relative aspect-video overflow-hidden bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/40 to-transparent" />

                  {/* Badge */}
                  {project.badge && (
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-blue-600/90 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-md">
                      {project.badge}
                    </span>
                  )}

                  {/* Quick Action Overlay Buttons */}
                  <div className="absolute bottom-4 right-4 flex items-center gap-2">
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-purple-600/90 hover:bg-purple-500 shadow-glow-purple transition-all"
                    >
                      Inspect Architecture
                    </button>
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="text-xs font-mono text-cyan-400 font-semibold">{project.category}</div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Tag Pills */}
                  <div className="pt-4 border-t border-white/10 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium text-purple-300 bg-purple-950/40 border border-purple-500/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="w-full py-2.5 rounded-xl text-xs font-bold text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-white/10 hover:border-blue-400/50 transition-all flex items-center justify-center gap-2"
                    >
                      <Layers className="w-3.5 h-3.5 text-blue-400" />
                      <span>View Detailed Specifications</span>
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Detail Fullscreen Modal */}
        <AnimatePresence>
          {activeModalProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-[#0B1120] border border-white/15 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl space-y-6"
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="absolute top-6 right-6 p-2 rounded-full bg-slate-900 text-slate-400 hover:text-white border border-white/10"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Title */}
                <div className="space-y-1">
                  <span className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider">
                    {activeModalProject.category} Project Specification
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                    {activeModalProject.title}
                  </h3>
                </div>

                {/* Preview Image */}
                <div className="rounded-2xl overflow-hidden border border-white/10 bg-slate-900">
                  <img
                    src={activeModalProject.image}
                    alt={activeModalProject.title}
                    className="w-full h-auto max-h-72 object-cover"
                  />
                </div>

                {/* Detailed Description */}
                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-white uppercase font-mono">Overview &amp; Purpose</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {activeModalProject.longDescription}
                  </p>
                </div>

                {/* Architecture Breakdown */}
                <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30 space-y-2">
                  <h4 className="text-xs font-mono text-purple-300 font-bold uppercase flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-purple-400" />
                    System Architecture Flow
                  </h4>
                  <p className="text-xs font-mono text-cyan-300 bg-slate-950 p-3 rounded-lg border border-white/5">
                    {activeModalProject.architecture}
                  </p>
                </div>

                {/* Core Features Checklist */}
                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-white uppercase font-mono">Key Features</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeModalProject.features.map((feat, fIdx) => (
                      <div key={fIdx} className="p-2.5 rounded-lg bg-slate-900/60 border border-white/5 flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-white uppercase font-mono">Tech Stack Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeModalProject.technologies.map((t, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-lg text-xs font-mono text-blue-300 bg-blue-950/50 border border-blue-500/30">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                  <button
                    onClick={() => setActiveModalProject(null)}
                    className="px-6 py-2.5 rounded-xl text-xs font-bold text-slate-300 bg-slate-800 hover:bg-slate-700"
                  >
                    Close Window
                  </button>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
