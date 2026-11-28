import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, CheckCircle2, Shield, Zap, Camera } from 'lucide-react';
import { ProfilePhotoUploader } from './ProfilePhotoUploader';

interface HeroProps {
  onOpenAiModal: () => void;
  onOpenDemo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAiModal, onOpenDemo }) => {
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [founderPhoto, setFounderPhoto] = useState<string>(() => {
    return localStorage.getItem('nexusflow_founder_photo') || '/public/assets/aistudio/Screenshot_20261128_211600_83e57578.jpg';
  });

  useEffect(() => {
    if (!localStorage.getItem('nexusflow_founder_photo')) {
      localStorage.setItem('nexusflow_founder_photo', '/public/assets/aistudio/Screenshot_20261128_211600_83e57578.jpg');
    }
    const handleStorage = () => {
      setFounderPhoto(localStorage.getItem('nexusflow_founder_photo') || '/public/assets/aistudio/Screenshot_20261128_211600_83e57578.jpg');
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return (
    <section className="relative pt-20 pb-24 overflow-hidden bg-radial-gradient">
      {/* Background Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto space-y-8">
          {/* Owner / Founder Badge with Professional Photo */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-medium text-slate-300 shadow-sm">
            <button 
              onClick={() => setIsPhotoModalOpen(true)}
              className="w-9 h-9 rounded-full overflow-hidden border-2 border-indigo-500/80 flex items-center justify-center bg-slate-950 relative group shrink-0 shadow-lg"
              title="Click to change your founder photo"
            >
              {founderPhoto ? (
                <img src={founderPhoto} alt="Atharv Nandkishor Bhanuse" className="w-full h-full object-cover" />
              ) : (
                <Camera className="w-3.5 h-3.5 text-indigo-400 group-hover:scale-110 transition-transform" />
              )}
            </button>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Founded & Owned by <strong className="text-white font-semibold">Atharv Nandkishor Bhanuse</strong></span>
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] text-wrap balance">
            Turn Your Ideas Into Reality — <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-300 to-cyan-400">Effortlessly.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-slate-400 font-normal max-w-2xl mx-auto leading-relaxed">
            We build modern, powerful, and intuitive solutions designed to simplify your workflow and elevate your business.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={onOpenDemo}
              className="w-full sm:w-auto px-8 py-4 text-sm font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2.5 group"
            >
              <span>Get Started Now</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onOpenDemo}
              className="w-full sm:w-auto px-8 py-4 text-sm font-bold text-slate-200 bg-slate-900/80 border border-slate-800 rounded-xl hover:bg-slate-800 hover:text-white transition-all flex items-center justify-center gap-2.5"
            >
              <Play className="w-4 h-4 text-indigo-400 fill-indigo-400/20" />
              <span>See How It Works</span>
            </button>
          </div>

          {/* Trust Metadata */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>No complex setup required</span>
            </div>
            <span aria-hidden="true">·</span>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-indigo-400" />
              <span>Enterprise-grade security</span>
            </div>
            <span aria-hidden="true">·</span>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span>Instant AI integration</span>
            </div>
          </div>
        </div>

        {/* Hero Preview Card / Dashboard Mockup */}
        <div className="mt-16 max-w-5xl mx-auto relative rounded-2xl border border-slate-800 bg-slate-900/60 p-3 shadow-2xl backdrop-blur-xl">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent rounded-2xl pointer-events-none" />
          <div className="rounded-xl overflow-hidden border border-slate-800/80 aspect-video relative bg-slate-950 flex items-center justify-center">
            <img 
              src="/src/assets/images/hero_dashboard_preview_1794405164303.jpg" 
              alt="NexusFlow Platform Dashboard Preview"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Interactive Overlay Badge */}
            <div className="absolute bottom-6 left-6 bg-slate-950/90 border border-slate-800 px-4 py-3 rounded-xl backdrop-blur-md flex items-center gap-3 shadow-xl">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
              <div>
                <p className="text-xs font-semibold text-white">Live Workflow Engine Active</p>
                <p className="text-[11px] text-slate-400">Owner & Founder: Atharv Nandkishor Bhanuse</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProfilePhotoUploader 
        isOpen={isPhotoModalOpen}
        onClose={() => setIsPhotoModalOpen(false)}
        onPhotoUpdated={(url) => setFounderPhoto(url)}
      />
    </section>
  );
};
