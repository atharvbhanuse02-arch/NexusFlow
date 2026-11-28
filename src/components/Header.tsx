import React from 'react';
import { Sparkles, Download } from 'lucide-react';

interface HeaderProps {
  onOpenAiModal: () => void;
  onOpenDemo: () => void;
  onOpenDownloadModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAiModal, onOpenDemo, onOpenDownloadModal }) => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/90 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark with Generated Professional Logo */}
        <a href="#" className="flex items-center gap-3 group whitespace-nowrap shrink-0">
          <div className="w-10 h-10 rounded-xl overflow-hidden border border-indigo-500/30 shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <img 
              src="/src/assets/images/nexus_flow_logo_1795783928501.jpg" 
              alt="NexusFlow Logo"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-white flex items-center gap-1.5">
              NexusFlow
              <span className="text-[10px] uppercase tracking-wider font-semibold px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Enterprise
              </span>
            </span>
            <span className="text-[11px] text-slate-400 font-medium">
              Directed by Atharv Nandkishor Bhanuse
            </span>
          </div>
        </a>

        {/* Zone 2: 4-5 clean single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#benefits" className="hover:text-white transition-colors whitespace-nowrap shrink-0">Why Us</a>
          <a href="#features" className="hover:text-white transition-colors whitespace-nowrap shrink-0">Features</a>
          <a href="#growth-metrics" className="hover:text-white transition-colors whitespace-nowrap shrink-0">Metrics</a>
          <a href="#pricing" className="hover:text-white transition-colors whitespace-nowrap shrink-0">Calculator</a>
          <a href="#testimonials" className="hover:text-white transition-colors whitespace-nowrap shrink-0">Testimonials</a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenDownloadModal}
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-800 rounded-lg hover:bg-slate-800 transition-all whitespace-nowrap shrink-0 shadow-sm"
          >
            <Download className="w-3.5 h-3.5 text-indigo-400" />
            <span>Download Code</span>
          </button>
          <button
            onClick={onOpenAiModal}
            className="hidden md:flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-indigo-300 bg-indigo-950/60 border border-indigo-500/30 rounded-lg hover:bg-indigo-900/60 transition-all whitespace-nowrap shrink-0 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>AI Generator</span>
          </button>
          <button
            onClick={onOpenDemo}
            className="px-4 py-2.5 text-xs font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/30 whitespace-nowrap shrink-0"
          >
            Get Started Now
          </button>
        </div>
      </div>
    </header>
  );
};
