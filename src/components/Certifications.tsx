import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Eye, Download, X } from 'lucide-react';
import { PORTFOLIO_DATA, Certificate } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);

  const handleDownload = (cert: Certificate) => {
    const link = document.createElement('a');
    link.href = cert.image;
    link.download = `${cert.title.replace(/\s+/g, '_')}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="certifications" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-xs font-semibold text-cyan-400 uppercase tracking-widest">
            <Award className="w-3.5 h-3.5 text-cyan-400" />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Certifications &amp; <span className="gradient-text-blue-purple">Offer Letters</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Official industrial certificates and appointment letters validating Gaurav's Artificial Intelligence engineering track record.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PORTFOLIO_DATA.certificates.map((cert) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-panel rounded-3xl border border-white/10 overflow-hidden glass-panel-hover flex flex-col justify-between group"
            >
              {/* Thumbnail Box */}
              <div className="relative aspect-[4/3] bg-slate-900 overflow-hidden border-b border-white/10">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 backdrop-blur-[2px]">
                  <button
                    onClick={() => setActiveCert(cert)}
                    className="p-3 rounded-full bg-blue-600 text-white shadow-glow-blue hover:scale-110 transition-transform"
                    title="View Fullscreen"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDownload(cert)}
                    className="p-3 rounded-full bg-purple-600 text-white shadow-glow-purple hover:scale-110 transition-transform"
                    title="Download Certificate"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                </div>

                {/* Badge */}
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/90 border border-cyan-500/40 text-cyan-300 text-[10px] font-mono font-bold">
                  {cert.badge}
                </span>
              </div>

              {/* Content Box */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="text-xs font-mono text-purple-400 font-semibold">{cert.organization}</div>
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                {/* Card Action Buttons */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                  {/* View Button */}
                  <button
                    onClick={() => setActiveCert(cert)}
                    className="flex-1 py-2 rounded-xl text-xs font-bold text-white bg-blue-600/80 hover:bg-blue-500 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>

                  {/* Download Button */}
                  <button
                    onClick={() => handleDownload(cert)}
                    className="flex-1 py-2 rounded-xl text-xs font-bold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-white/10 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5 text-purple-400" />
                    <span>Download</span>
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Fullscreen Popup Lightbox Modal */}
        <AnimatePresence>
          {activeCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-lg"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-[#0B1120] border border-white/20 rounded-3xl max-w-4xl w-full max-h-[95vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl space-y-6"
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveCert(null)}
                  className="absolute top-6 right-6 p-2 rounded-full bg-slate-900 text-slate-400 hover:text-white border border-white/10"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Header */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-purple-950 text-purple-300 border border-purple-500/30 text-[11px] font-mono font-bold">
                      {activeCert.organization}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{activeCert.issueDate}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                    {activeCert.title}
                  </h3>
                </div>

                {/* Fullscreen Image Preview Box */}
                <div className="rounded-2xl overflow-hidden border border-white/15 bg-slate-950 p-2 shadow-2xl">
                  <img
                    src={activeCert.image}
                    alt={activeCert.title}
                    className="w-full h-auto max-h-[60vh] object-contain rounded-xl mx-auto"
                  />
                </div>

                {/* Description & Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <p className="text-sm text-slate-300">
                    {activeCert.description}
                  </p>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      onClick={() => handleDownload(activeCert)}
                      className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-glow-blue flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Document</span>
                    </button>
                  </div>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
