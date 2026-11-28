import React from 'react';
import { Zap, ShieldCheck, Gauge } from 'lucide-react';
import { motion } from 'motion/react';

export const ValueProps: React.FC = () => {
  const benefits = [
    {
      icon: Zap,
      title: 'Effortless Workflows',
      description: 'Streamline your operations with smart tools built for speed and simplicity.',
      metric: '85% faster execution'
    },
    {
      icon: ShieldCheck,
      title: 'Professional Quality',
      description: 'Premium, battle-tested design that instills trust from day one.',
      metric: '100% verified architecture'
    },
    {
      icon: Gauge,
      title: 'Fast & Reliable',
      description: 'Optimized for performance so you can focus on growing, not troubleshooting.',
      metric: '99.99% uptime SLA'
    }
  ];

  return (
    <section id="benefits" className="py-24 border-t border-slate-900 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto space-y-4 mb-16"
        >
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">Value Proposition</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Why Choose Us?</h3>
          <p className="text-slate-400 text-sm sm:text-base">
            Engineered under the rigorous standards of Atharv Nandkishor Bhanuse to deliver unmatched operational excellence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-indigo-500/50 transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <div className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-white tracking-tight">{benefit.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-800/60 flex items-center justify-between">
                  <span className="text-xs font-semibold text-indigo-400 font-mono">{benefit.metric}</span>
                  <span className="text-xs text-slate-500">0{index + 1} // Core Pillar</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
