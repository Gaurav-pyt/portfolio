import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownloadPDF = () => {
    const element = document.createElement("a");
    const file = new Blob([
      `GAURAV HOODA - AI AGENTIC DEVELOPER & FULL STACK ENGINEER\n` +
      `Email: ${PORTFOLIO_DATA.personalInfo.email}\n` +
      `University: Uttaranchal University (B.Tech CSE)\n\n` +
      `SUMMARY:\n${PORTFOLIO_DATA.personalInfo.bio}\n\n` +
      `EXPERIENCE:\n` +
      `1. Scalezix Ventures LLP - AI Agentic Development Intern (Present)\n` +
      `2. InternsElite - Artificial Intelligence Intern (June 2025 - August 2025)\n\n` +
      `KEY SKILLS:\n` +
      `AI: LangChain, LangGraph, OpenAI API, RAG, Prompt Engineering, Vector DBs\n` +
      `Languages: Python, Java, JavaScript, C\n` +
      `Full Stack: React, Tailwind CSS, Node.js, Express.js, MongoDB, MySQL\n`
    ], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = "Gaurav_Hooda_AI_Resume.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-lg"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="bg-[#0B1120] border border-white/20 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 relative shadow-2xl space-y-6"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Gaurav Hooda — Curriculum Vitae</h3>
                <span className="text-xs text-cyan-400 font-mono">Verified Candidate Resume</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleDownloadPDF}
                className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-glow-blue flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-full text-slate-400 hover:text-white bg-slate-900 border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Document Content Preview */}
          <div className="space-y-6 text-slate-300 text-xs sm:text-sm leading-relaxed bg-slate-950/60 p-6 rounded-2xl border border-white/5">
            
            {/* Personal Summary */}
            <div className="space-y-2 border-b border-white/10 pb-4">
              <h4 className="text-xs font-mono font-bold text-blue-400 uppercase tracking-widest">
                Executive Profile
              </h4>
              <p className="text-slate-200">
                {PORTFOLIO_DATA.personalInfo.bio}
              </p>
            </div>

            {/* Education */}
            <div className="space-y-2 border-b border-white/10 pb-4">
              <h4 className="text-xs font-mono font-bold text-purple-400 uppercase tracking-widest">
                Education
              </h4>
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-bold text-white text-base">{PORTFOLIO_DATA.education.degree}</div>
                  <div className="text-xs text-blue-300">{PORTFOLIO_DATA.education.branch} — {PORTFOLIO_DATA.education.institution}</div>
                </div>
                <span className="font-mono text-xs text-slate-400">{PORTFOLIO_DATA.education.period}</span>
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-4 border-b border-white/10 pb-4">
              <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">
                Work Experience
              </h4>
              {PORTFOLIO_DATA.experiences.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex justify-between items-start">
                    <div className="font-bold text-white text-sm">{exp.position}</div>
                    <span className="font-mono text-xs text-slate-400">{exp.duration}</span>
                  </div>
                  <div className="text-xs text-purple-400 font-semibold">{exp.company} ({exp.mode})</div>
                  <ul className="list-disc list-inside space-y-1 text-slate-300 pt-1 text-xs">
                    {exp.responsibilities.slice(0, 4).map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Top Skills */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest">
                Technical Expertise
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {['OpenAI API', 'LangChain', 'LangGraph', 'AI Agents', 'RAG', 'Prompt Engineering', 'Python', 'Java', 'React', 'Tailwind CSS', 'Node.js', 'MongoDB', 'MySQL'].map((sk, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-md text-[11px] font-mono text-slate-200 bg-slate-900 border border-white/10">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom Action Buttons */}
          <div className="flex items-center justify-between border-t border-white/10 pt-4">
            <span className="text-xs font-mono text-slate-400">Gaurav Hooda Portfolio • 2026</span>
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-800 hover:bg-slate-700"
              >
                Close Preview
              </button>
            </div>
          </div>

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
