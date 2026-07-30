import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Bot } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface FooterProps {
  onOpenAgent: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAgent }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-[#030712] border-t border-white/10 pt-16 pb-12 overflow-hidden">
      {/* Glow hint */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-32 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-white/10">
          
          {/* Logo & Bio */}
          <div className="space-y-3 text-center md:text-left">
            <a href="#home" className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 p-[2px] shadow-glow-blue">
                <div className="w-full h-full bg-[#0B1120] rounded-[10px] flex items-center justify-center font-extrabold text-blue-400 text-base">
                  GH
                </div>
              </div>
              <span className="font-extrabold text-white text-xl tracking-tight">
                {PORTFOLIO_DATA.personalInfo.name}
              </span>
            </a>
            <p className="text-xs text-slate-400 max-w-sm">
              AI Agentic Developer &amp; Full Stack Engineer specializing in LangChain, LangGraph, RAG, and intelligent web applications.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <a href="#home" className="hover:text-blue-400 transition-colors">Home</a>
            <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
            <a href="#experience" className="hover:text-blue-400 transition-colors">Experience</a>
            <a href="#education" className="hover:text-blue-400 transition-colors">Education</a>
            <a href="#skills" className="hover:text-blue-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
            <a href="#certifications" className="hover:text-blue-400 transition-colors">Certifications</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
          </div>

          {/* Social Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenAgent}
              className="p-2.5 rounded-xl bg-purple-950/50 border border-purple-500/30 text-purple-300 hover:bg-purple-900/60 transition-colors"
              title="AI Agent Chat"
            >
              <Bot className="w-4 h-4" />
            </button>
            <a
              href={`mailto:${PORTFOLIO_DATA.personalInfo.email}`}
              className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white hover:border-blue-400 transition-colors"
              aria-label="Email Gaurav"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white hover:border-blue-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white hover:border-blue-400 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="text-center sm:text-left space-y-1">
            <p className="font-medium text-slate-300">
              Designed &amp; Developed by <span className="text-blue-400 font-bold">Gaurav Hooda</span>
            </p>
            <p className="text-[11px] text-slate-500 font-mono">
              © 2026 All Rights Reserved. Built with React, Tailwind CSS &amp; Framer Motion.
            </p>
          </div>

          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-glow-blue hover:scale-105 transition-all flex items-center gap-2 text-xs font-bold"
          >
            <span>Back To Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
