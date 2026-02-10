import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Zap, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

interface HeroProps {
  onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-50/60 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-violet-50/60 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute top-[20%] right-[10%] w-64 h-64 bg-blue-50/40 blur-[80px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-left"
          >
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-xs font-black uppercase tracking-widest mb-8 border border-indigo-100 shadow-sm"
            >
              <Sparkles className="w-4 h-4 fill-indigo-200" />
              Excellence Numérique Premium
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-neutral-900 mb-8 leading-[1.05]">
              Propulsez votre <br />
              <span className="relative inline-block">
                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 bg-300% animate-gradient">
                  Succès Digital
                </span>
                <div className="absolute -bottom-2 left-0 w-full h-3 bg-indigo-100/60 -rotate-1 -z-10 rounded-full" />
              </span>
            </h1>
            
            <p className="max-w-xl text-lg md:text-xl text-neutral-500 mb-12 leading-relaxed">
              Accédez à une bibliothèque exclusive de ressources haut de gamme. Business, Design, Logiciels : tout ce dont vous avez besoin pour dominer votre marché.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <button 
                onClick={onExplore}
                className="group relative w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 flex items-center justify-center gap-3 overflow-hidden"
              >
                <span className="relative z-10">Explorer le catalogue</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              
              <button 
                onClick={() => toast.info("Démos en cours de préparation.")}
                className="w-full sm:w-auto px-8 py-4 bg-white text-neutral-900 font-bold border-2 border-neutral-100 rounded-2xl hover:border-indigo-200 hover:bg-neutral-50 transition-all active:scale-95"
              >
                Voir les démos
              </button>
            </div>

            <div className="mt-12 pt-8 border-t border-neutral-100 flex flex-wrap gap-8">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-neutral-700">100% Sécurisé</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-orange-50 text-orange-600 rounded-lg">
                  <Zap className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-neutral-700">Accès Direct</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/20 to-violet-500/20 rounded-[3rem] blur-2xl group-hover:opacity-100 transition-opacity opacity-70" />
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-[12px] border-white ring-1 ring-neutral-200">
                <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/da20d483-4707-46fb-876f-4707f2cc7199/hero-background-232c9c54-1770669487550.webp" 
                  alt="Digital Marketplace"
                  className="w-full aspect-[4/5] object-cover hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/90 backdrop-blur-md rounded-2xl border border-white/50 shadow-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-1">Nouveau Release</p>
                      <p className="text-lg font-bold text-neutral-900 leading-tight">Pack Assets Web 2024</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-neutral-500 line-through">45.000 FCFA</p>
                      <p className="text-xl font-black text-indigo-600">29.900 FCFA</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};