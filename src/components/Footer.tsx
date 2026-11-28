import React from 'react';
import { Layers, ArrowRight, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onOpenDemo: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDemo }) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400">
      {/* Final Call to Action Section */}
      <div className="max-w-7xl mx-auto px-6 py-20 border-b border-slate-900">
        <div className="max-w-4xl mx-auto text-center space-y-8 p-10 sm:p-16 rounded-3xl bg-gradient-to-br from-indigo-950/40 via-slate-900/60 to-slate-950 border border-indigo-500/20 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-4 relative z-10">
            <h3 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Ready to Upgrade Your Workflow?
            </h3>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
              Join hundreds of satisfied users and start building smarter today under the leadership of Atharv Nandkishor Bhanuse.
            </p>
          </div>

          <div className="pt-2 relative z-10">
            <button
              onClick={onOpenDemo}
              className="px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-all shadow-xl shadow-indigo-600/30 inline-flex items-center gap-2.5 group"
            >
              <span>Launch Your Project Today</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">
              ANB
            </div>
            <span className="text-lg font-bold text-white">NexusFlow</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Professional workflow automation and landing page studio directed by Atharv Nandkishor Bhanuse.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Platform</h4>
          <ul className="space-y-2.5 text-xs">
            <li><a href="#benefits" className="hover:text-white transition-colors">Why Choose Us</a></li>
            <li><a href="#features" className="hover:text-white transition-colors">Key Features</a></li>
            <li><a href="#pricing" className="hover:text-white transition-colors">Pricing & ROI</a></li>
            <li><a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Leadership</h4>
          <ul className="space-y-2.5 text-xs">
            <li className="text-slate-300 font-semibold">Atharv Nandkishor Bhanuse</li>
            <li className="text-slate-500">Principal Architect & Founder</li>
            <li className="text-slate-500">Enterprise Studio Operations</li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Security & SLA</h4>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>99.99% Guaranteed Uptime</span>
            </div>
            <p className="text-slate-400 text-[11px]">SOC2 Type II Certified Infrastructure</p>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto px-6 py-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>© 2026 Atharv Nandkishor Bhanuse. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-slate-400 transition-colors">Security</a>
        </div>
      </div>
    </footer>
  );
};
