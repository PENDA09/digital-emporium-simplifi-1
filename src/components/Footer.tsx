import React from 'react';
import { Facebook, Instagram, Mail, Phone, MessageCircle, Music2, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-950 text-white pt-32 pb-12 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8">
            <a href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-black">L</div>
              <span className="text-2xl font-black tracking-tighter text-white">
                LUMINA<span className="text-indigo-500">DIGITAL</span>
              </span>
            </a>
            <p className="text-neutral-500 leading-relaxed font-medium">
              La marketplace de référence pour les ressources numériques premium. Élevez vos projets avec nos solutions exclusives.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61576622200780", label: "Facebook" },
                { icon: Instagram, href: "https://www.instagram.com/mpn2207/", label: "Instagram" },
                { icon: Music2, href: "https://www.tiktok.com/@pendandiaye381?lang=fr", label: "TikTok" },
                { icon: MessageCircle, href: "https://wa.me/221784356014", label: "WhatsApp" }
              ].map((social, idx) => (
                <a 
                  key={idx}
                  href={social.href}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-11 h-11 bg-neutral-900 border border-neutral-800 rounded-xl flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-500 transition-all group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-neutral-400 mb-8">Univers</h4>
            <ul className="space-y-4 text-neutral-500 font-bold">
              <li><a href="#" className="hover:text-indigo-400 transition-colors inline-block hover:translate-x-1 transform duration-300">Business & Bureautique</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors inline-block hover:translate-x-1 transform duration-300">Design & Multimédia</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors inline-block hover:translate-x-1 transform duration-300">Éducation & Savoir</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors inline-block hover:translate-x-1 transform duration-300">Logiciels & Web</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-neutral-400 mb-8">Support</h4>
            <ul className="space-y-4 text-neutral-500 font-bold">
              <li><a href="#" className="hover:text-indigo-400 transition-colors inline-block hover:translate-x-1 transform duration-300">Centre d'aide</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors inline-block hover:translate-x-1 transform duration-300">FAQ</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors inline-block hover:translate-x-1 transform duration-300">Conditions Générales</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors inline-block hover:translate-x-1 transform duration-300">Confidentialité</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-neutral-400 mb-8">Contact Direct</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-indigo-600/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-indigo-500" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-neutral-500 uppercase tracking-widest mb-1">Email</p>
                  <a href="mailto:penmakhdiaye@gmail.com" className="text-sm font-bold hover:text-indigo-400 transition-colors">
                    penmakhdiaye@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-emerald-600/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-5 h-5 text-emerald-500" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-neutral-500 uppercase tracking-widest mb-1">WhatsApp</p>
                  <a href="https://wa.me/221784356014" target="_blank" rel="noopener noreferrer" className="text-sm font-bold hover:text-emerald-400 transition-colors">
                    +221 784356014
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-neutral-600 text-sm font-bold">
            © 2024 Lumina Digital. Créé avec passion pour l'excellence.
          </p>
          
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-6 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
              <div className="h-5 px-2 bg-blue-500 rounded text-[8px] font-black flex items-center justify-center">WAVE</div>
              <div className="h-5 px-2 bg-orange-500 rounded text-[8px] font-black flex items-center justify-center">OM</div>
            </div>
            
            <button 
              onClick={scrollToTop}
              className="w-12 h-12 bg-neutral-900 border border-neutral-800 rounded-2xl flex items-center justify-center hover:bg-white hover:text-black transition-all group"
            >
              <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};