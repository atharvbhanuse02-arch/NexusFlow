import React, { useState } from 'react';
import { Check, ArrowRight, Shield } from 'lucide-react';

interface PricingCalculatorProps {
  onOpenDemo: () => void;
}

export const PricingCalculator: React.FC<PricingCalculatorProps> = ({ onOpenDemo }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [teamSize, setTeamSize] = useState(15);

  const basePrice = 29;
  const discount = billingCycle === 'annual' ? 0.8 : 1;
  const calculatedPrice = Math.round(basePrice * teamSize * discount);

  return (
    <section id="pricing" className="py-24 border-t border-slate-900 bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">Transparent ROI</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Scale According to Your Team</h3>
          <p className="text-slate-400 text-sm sm:text-base">
            Simple, predictable pricing built for high-performance teams directed by Atharv Nandkishor Bhanuse.
          </p>

          {/* Billing Toggle */}
          <div className="pt-4 flex items-center justify-center gap-3">
            <span className={`text-sm ${billingCycle === 'monthly' ? 'text-white font-semibold' : 'text-slate-400'}`}>Monthly</span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
              className="w-14 h-8 rounded-full bg-slate-800 p-1 relative transition-colors"
            >
              <div className={`w-6 h-6 rounded-full bg-indigo-600 transition-transform ${
                billingCycle === 'annual' ? 'translate-x-6' : 'translate-x-0'
              }`} />
            </button>
            <span className={`text-sm flex items-center gap-1.5 ${billingCycle === 'annual' ? 'text-white font-semibold' : 'text-slate-400'}`}>
              <span>Annual</span>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Pricing Card & Calculator Grid */}
        <div className="max-w-4xl mx-auto p-8 sm:p-12 rounded-3xl bg-slate-900/60 border border-slate-800/80 shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block text-xs font-semibold px-3 py-1 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Professional Tier
            </div>
            <h4 className="text-2xl font-bold text-white">Full Workflow Suite</h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              Everything your team needs to automate operations, connect services, and accelerate growth.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Unlimited workflow automations</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Real-time Gemini AI integration</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>24/7 dedicated engineering support</span>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 space-y-6 text-center">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Team Size: {teamSize} Members</span>
              <input 
                type="range" 
                min="1" 
                max="100" 
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
            </div>

            <div className="py-4">
              <span className="text-5xl font-extrabold text-white tracking-tight">${calculatedPrice}</span>
              <span className="text-slate-400 text-sm"> / month</span>
            </div>

            <button
              onClick={onOpenDemo}
              className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2"
            >
              <span>Launch Your Project Today</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-indigo-400" />
              <span>Directed by Atharv Nandkishor Bhanuse · 14-day free trial</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
