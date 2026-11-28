import React from 'react';
import { motion } from 'motion/react';

export const OwnerShowcase: React.FC = () => {
  const photoPath = localStorage.getItem('nexusflow_founder_photo') || '/public/assets/aistudio/Screenshot_20261128_211600_83e57578.jpg';

  return (
    <section className="py-24 bg-slate-950 flex items-center justify-center">
      <div className="max-w-xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border border-pink-500/30 bg-slate-900/90 p-8 shadow-[0_0_50px_rgba(236,72,153,0.15)] overflow-hidden"
        >
          {/* Top Stats Grid */}
          <div className="grid grid-cols-2 gap-6 mb-8 relative z-10">
            <div className="space-y-1">
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">5 lakh+</h3>
              <p className="text-[11px] font-semibold text-slate-300 tracking-wide uppercase">
                1.5L OFFLINE, REST COURSE VIDEOS
              </p>
              <div className="w-16 h-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mt-2" />
            </div>

            <div className="space-y-1 text-right">
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">700K+</h3>
              <p className="text-[11px] font-semibold text-slate-300 tracking-wide uppercase">
                COMMUNITY REACH
              </p>
              <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mt-2 ml-auto" />
            </div>
          </div>

          {/* Center Creator Photo */}
          <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-950 border border-slate-800 shadow-2xl flex items-center justify-center">
            <img 
              src={photoPath} 
              alt="Atharv Nandkishor Bhanuse - Owner & Creator"
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            
            {/* Owner Name Overlay */}
            <div className="absolute bottom-4 left-4 right-4 bg-slate-950/80 backdrop-blur-md border border-slate-800/80 p-3.5 rounded-xl flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-white">Atharv Nandkishor Bhanuse</p>
                <p className="text-[10px] text-pink-400 font-medium">Owner & Founder, NexusFlow</p>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-pink-500 animate-pulse" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
