import React, { useState } from 'react';
import { Network, Sliders, Headphones, Check, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const Features: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const features = [
    {
      id: 'integration',
      title: 'Simple Integration',
      subtitle: 'Plug & Play Architecture',
      description: 'Connect seamlessly with your existing tools in just a few clicks. No complex setup required.',
      details: [
        'Instant REST API & Webhook synchronization',
        'One-click auth for major cloud providers',
        'Automated schema mapping and data validation'
      ],
      badge: 'Zero Friction'
    },
    {
      id: 'tailored',
      title: 'Tailored Solutions',
      subtitle: 'Custom Scalability',
      description: 'Customized features built to scale alongside your goals and daily needs.',
      details: [
        'Dynamic workflow builder with drag-and-drop logic',
        'Role-based access control (RBAC) & team permissions',
        'Adaptive resource scaling based on traffic load'
      ],
      badge: 'Enterprise Grade'
    },
    {
      id: 'support',
      title: '24/7 Dedicated Support',
      subtitle: 'Expert Assistance',
      description: 'Get quick, reliable assistance whenever you need a hand.',
      details: [
        'Direct SLA-backed engineer support channel',
        'Interactive documentation & video knowledge base',
        'Proactive system health monitoring & alerts'
      ],
      badge: 'Always On'
    }
  ];

  return (
    <section id="features" className="py-24 border-t border-slate-900 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto space-y-4 mb-16"
        >
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">Key Features & Services</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Built for Maximum Impact</h3>
          <p className="text-slate-400 text-sm sm:text-base">
            Explore the core capabilities crafted under the leadership of Atharv Nandkishor Bhanuse.
          </p>
        </motion.div>

        {/* Interactive Feature Tabs */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {features.map((feature, idx) => (
            <button
              key={feature.id}
              onClick={() => setActiveTab(idx)}
              className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all flex items-center gap-2.5 ${
                activeTab === idx 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <span>{feature.title}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                activeTab === idx ? 'bg-indigo-700 text-indigo-100' : 'bg-slate-800 text-slate-300'
              }`}>
                {feature.badge}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Active Feature Display Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center p-8 sm:p-12 rounded-3xl bg-slate-900/40 border border-slate-800/80"
        >
          <div className="space-y-6">
            <div className="inline-block text-xs font-semibold px-3 py-1 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              {features[activeTab].subtitle}
            </div>
            <h4 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {features[activeTab].title}
            </h4>
            <p className="text-slate-300 text-base leading-relaxed">
              {features[activeTab].description}
            </p>

            <ul className="space-y-3 pt-2">
              {features[activeTab].details.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-slate-800 aspect-video bg-slate-950 flex items-center justify-center shadow-2xl">
            <img 
              src="/src/assets/images/feature_workspace_1794405164404.jpg" 
              alt="Feature Workspace Preview"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6">
              <div className="text-xs font-mono text-indigo-300 bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800">
                ACTIVE MODULE // {features[activeTab].title.toUpperCase()}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
