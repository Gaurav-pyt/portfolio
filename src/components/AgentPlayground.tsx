import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, X, User } from 'lucide-react';

interface Message {
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
}

interface AgentPlaygroundProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AgentPlayground: React.FC<AgentPlaygroundProps> = ({ isOpen, onClose }) => {
  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'agent',
      text: `Hello! I am Gaurav Hooda's AI Agentic Assistant. Ask me anything about Gaurav's internships at Scalezix & InternsElite, his LangGraph/LangChain projects, skills, or education at Uttaranchal University!`,
      timestamp: 'Just now'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const quickPrompts = [
    "Tell me about Gaurav's role at Scalezix Ventures",
    "What are Gaurav's top AI skills?",
    "Explain his AI Agent Automation Platform",
    "Is Gaurav available for full-time or intern roles?"
  ];

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const newMsg: Message = {
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, newMsg]);
    if (!textToSend) setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      let botResponse = "";
      const lower = text.toLowerCase();

      if (lower.includes('scalezix') || lower.includes('internship') || lower.includes('experience')) {
        botResponse = `Gaurav is currently working as an AI Agentic Development Intern at Scalezix Ventures LLP (45 Days Remote). He specializes in building autonomous AI Agents, LangGraph cyclic state workflows, OpenAI API integrations, and RAG pipelines with Vector DBs. Previously, he completed an AI Internship at InternsElite!`;
      } else if (lower.includes('skill') || lower.includes('tech') || lower.includes('langchain') || lower.includes('python')) {
        botResponse = `Gaurav's primary technical toolkit includes:\n• AI: LangChain, LangGraph, OpenAI API, RAG Pipelines, Prompt Engineering, Vector Databases\n• Programming: Python, Java, JavaScript, C\n• Web & DB: React, Tailwind CSS, Node.js, Express.js, MongoDB, MySQL`;
      } else if (lower.includes('project') || lower.includes('automation') || lower.includes('bi')) {
        botResponse = `Gaurav has built 4 major projects:\n1. AI Business Intelligence Platform (React, Node, MongoDB, OpenAI API)\n2. AI Agent Automation Platform (LangChain, LangGraph, Python, FastAPI)\n3. Student Management System (Java, MySQL)\n4. AI Developer Portfolio Website (React, TypeScript, Tailwind)`;
      } else if (lower.includes('education') || lower.includes('university') || lower.includes('college')) {
        botResponse = `Gaurav is pursuing a Bachelor of Technology (B.Tech) in Computer Science Engineering at Uttaranchal University (Dehradun, India) with focus on AI & Systems Design.`;
      } else if (lower.includes('hire') || lower.includes('role') || lower.includes('available')) {
        botResponse = `Yes! Gaurav Hooda is actively open for AI Agentic Developer, LangGraph Engineer, and Full Stack Engineering roles. You can contact him directly via email at azadgaurav4@gmail.com or submit the contact form!`;
      } else {
        botResponse = `Gaurav Hooda is an AI Agentic Developer specializing in LLMs, LangChain, LangGraph, RAG, and Full Stack technologies. Feel free to ask about his Scalezix internship or check out his project gallery!`;
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'agent',
          text: botResponse,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsTyping(false);
    }, 900);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="bg-[#0B1120] border border-purple-500/30 rounded-3xl max-w-2xl w-full h-[620px] flex flex-col shadow-2xl overflow-hidden relative"
        >
          {/* Header Bar */}
          <div className="p-4 sm:p-5 bg-gradient-to-r from-blue-950/80 via-purple-950/80 to-slate-900 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 p-[2px] shadow-glow-purple">
                <div className="w-full h-full bg-[#0B1120] rounded-[14px] flex items-center justify-center text-purple-400">
                  <Bot className="w-5 h-5 animate-pulse" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-white text-base">Gaurav's AI Twin Agent</h3>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 font-mono text-[10px]">
                    Online
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono">LangGraph Reasoning Simulation</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-white bg-slate-900 border border-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat History */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-950/50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'agent' && (
                  <div className="w-8 h-8 rounded-xl bg-purple-600/30 border border-purple-500/30 flex items-center justify-center text-purple-300 shrink-0 mt-1">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[80%] p-4 rounded-2xl text-xs sm:text-sm whitespace-pre-line leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-none shadow-glow-blue'
                      : 'glass-panel border border-white/10 text-slate-200 rounded-tl-none'
                  }`}
                >
                  {msg.text}
                  <div className={`text-[10px] mt-1.5 font-mono ${msg.sender === 'user' ? 'text-blue-200 text-right' : 'text-slate-500'}`}>
                    {msg.timestamp}
                  </div>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-xl bg-blue-600/30 border border-blue-500/30 flex items-center justify-center text-blue-300 shrink-0 mt-1">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs font-mono text-purple-400 p-2">
                <Bot className="w-4 h-4 animate-spin" />
                <span>Agent is reasoning and evaluating query...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions Chips */}
          <div className="px-4 py-2 bg-slate-900/90 border-t border-white/5 flex gap-2 overflow-x-auto no-scrollbar">
            {quickPrompts.map((prompt, pIdx) => (
              <button
                key={pIdx}
                onClick={() => handleSendMessage(prompt)}
                className="px-3 py-1 rounded-full text-[11px] font-medium text-slate-300 bg-slate-800 hover:bg-purple-900/50 border border-white/10 hover:border-purple-400 whitespace-nowrap transition-colors"
              >
                💡 {prompt}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-4 bg-[#0B1120] border-t border-white/10 flex items-center gap-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask about Gaurav's AI projects, skills, or experience..."
              className="flex-1 px-4 py-3 rounded-xl bg-slate-950 text-slate-100 placeholder-slate-500 text-xs sm:text-sm border border-white/10 focus:border-blue-500 outline-none"
            />
            <button
              onClick={() => handleSendMessage()}
              className="p-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-500 hover:to-purple-500 shadow-glow-blue transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
