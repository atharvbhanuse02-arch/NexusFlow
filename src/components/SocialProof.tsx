import React from 'react';
import { Quote, Star } from 'lucide-react';

export const SocialProof: React.FC = () => {
  const testimonials = [
    {
      quote: "This platform completely transformed the way we handle our day-to-day operations. Fast, clean, and ridiculously easy to use.",
      author: "Alex Rivera",
      role: "Founder, Apex Innovations",
      rating: 5
    },
    {
      quote: "The architecture and attention to detail under Atharv Nandkishor Bhanuse's direction are second to none. Absolutely stellar performance.",
      author: "Sarah Chen",
      role: "VP of Product, Vertex Global",
      rating: 5
    },
    {
      quote: "We deployed our workflow suite in minutes instead of weeks. The AI integration is seamless and lightning fast.",
      author: "Marcus Vance",
      role: "CTO, Quantum Labs",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 border-t border-slate-900 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">Social Proof</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Trusted by Creators & Innovators Worldwide</h3>
          <p className="text-slate-400 text-sm sm:text-base">
            See how industry leaders elevate their workflows with our professional solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div 
              key={idx}
              className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800/80 flex flex-col justify-between space-y-6 hover:border-indigo-500/40 transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">{t.author}</h4>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
                <Quote className="w-5 h-5 text-indigo-500/40" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
