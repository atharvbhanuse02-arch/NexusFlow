import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How quickly can we get started with NexusFlow?',
      a: 'You can deploy your workflow and launch your project in minutes with our zero-friction onboarding and AI generator.'
    },
    {
      q: 'Who directs and oversees the platform architecture?',
      a: 'NexusFlow is professionally directed and architected by Atharv Nandkishor Bhanuse to ensure elite performance and security.'
    },
    {
      q: 'Can we integrate with our existing enterprise stack?',
      a: 'Yes! Our platform provides seamless REST APIs, webhooks, and one-click auth connectors for all major cloud and database tools.'
    },
    {
      q: 'What kind of support is included?',
      a: 'All professional tiers include 24/7 dedicated support with SLA-backed response times from senior engineers.'
    }
  ];

  return (
    <section id="faq" className="py-24 border-t border-slate-900 bg-slate-950/80">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">Questions & Answers</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Frequently Asked Questions</h3>
          <p className="text-slate-400 text-sm sm:text-base">
            Everything you need to know about our workflow solutions and professional services.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className="rounded-2xl bg-slate-900/60 border border-slate-800/80 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-white text-base hover:text-indigo-400 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-indigo-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-slate-300 text-sm leading-relaxed border-t border-slate-800/40 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
