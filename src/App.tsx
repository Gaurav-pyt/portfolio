import React, { useState } from 'react';
import { BackgroundParticles } from './components/BackgroundParticles';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { AgentPlayground } from './components/AgentPlayground';
import { Bot, Sparkles } from 'lucide-react';

export function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isAgentOpen, setIsAgentOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 selection:bg-blue-500 selection:text-white font-sans overflow-x-hidden">
      {/* Background Particle Animation Canvas */}
      <BackgroundParticles />

      {/* Top Reading Progress Indicator Bar */}
      <ScrollProgress />

      {/* Navigation Header */}
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenAgent={() => setIsAgentOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <About />
        <Experience />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Achievements />
        <Contact />
      </main>

      {/* Footer */}
      <Footer onOpenAgent={() => setIsAgentOpen(true)} />

      {/* Interactive Modals */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <AgentPlayground
        isOpen={isAgentOpen}
        onClose={() => setIsAgentOpen(false)}
      />

      {/* Floating AI Chat Launcher Widget Button */}
      <button
        onClick={() => setIsAgentOpen(true)}
        className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-gradient-to-tr from-blue-600 via-purple-600 to-cyan-400 text-white shadow-glow-purple hover:scale-110 transition-all duration-300 flex items-center gap-2 group"
        aria-label="Open AI Assistant"
      >
        <Bot className="w-6 h-6 animate-pulse" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap text-xs font-bold font-mono pr-1">
          Chat with AI Agent
        </span>
      </button>
    </div>
  );
}

export default App;
