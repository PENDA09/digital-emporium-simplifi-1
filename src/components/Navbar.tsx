import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, User, LogOut, ChevronDown, Package } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onCategorySelect: (id: string) => void;
  user: { name: string; email: string } | null;
  onLogout: () => void;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  cartCount, 
  onOpenCart, 
  onCategorySelect, 
  user, 
  onLogout, 
  onOpenAuth 
}) => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-10">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="group flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform">
                <span className="text-white font-black text-xl">L</span>
              </div>
              <span className="text-2xl font-black tracking-tighter text-neutral-900">
                LUMINA<span className="text-indigo-600">DIGITAL</span>
              </span>
            </button>
            <div className="hidden lg:flex items-center gap-8 text-sm font-semibold text-neutral-500">
              <button onClick={() => onCategorySelect('business')} className="hover:text-indigo-600 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-indigo-600 hover:after:w-full after:transition-all">Business</button>
              <button onClick={() => onCategorySelect('design')} className="hover:text-indigo-600 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-indigo-600 hover:after:w-full after:transition-all">Design</button>
              <button onClick={() => onCategorySelect('education')} className="hover:text-indigo-600 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-indigo-600 hover:after:w-full after:transition-all">\u00c9ducation</button>
              <button onClick={() => onCategorySelect('software')} className="hover:text-indigo-600 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-indigo-600 hover:after:w-full after:transition-all">Logiciels</button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => toast.info("La recherche sera bientôt disponible.")}
              className="hidden sm:flex p-2.5 text-neutral-600 hover:bg-neutral-100 rounded-xl transition-all active:scale-95"
            >
              <Search className="w-5 h-5" />
            </button>
            <button 
              onClick={onOpenCart}
              className="group relative p-2.5 text-neutral-600 hover:bg-neutral-100 rounded-xl transition-all active:scale-95"
            >
              <ShoppingCart className="w-5 h-5 group-hover:text-indigo-600 transition-colors" />
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-1 right-1 w-5 h-5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white shadow-sm"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>
            <div className="h-8 w-[1px] bg-neutral-200 mx-2 hidden sm:block" />
            
            {user ? (
              <div className="relative">
                <button 
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 pl-3 pr-2 py-2 bg-neutral-50 border border-neutral-100 text-neutral-900 font-bold text-sm rounded-xl hover:bg-white hover:shadow-md transition-all active:scale-95"
                >
                  <div className="w-7 h-7 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center">
                    <User className="w-4 h-4" />
                  </div>
                  <span className="hidden md:block truncate max-w-[100px]">{user.name.split(' ')[0]}</span>
                  <ChevronDown className={`w-4 h-4 text-neutral-400 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isUserMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setIsUserMenuOpen(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-2xl border border-neutral-100 overflow-hidden z-20"
                      >
                        <div className="p-4 border-b border-neutral-50">
                          <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1">Connecté en tant que</p>
                          <p className="text-sm font-black text-neutral-900 truncate">{user.email}</p>
                        </div>
                        <div className="p-2">
                          <button 
                            onClick={() => { setIsUserMenuOpen(false); toast.info("Vos achats seront bientôt visibles ici."); }}
                            className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-neutral-600 hover:bg-neutral-50 hover:text-indigo-600 rounded-xl transition-all text-left"
                          >
                            <Package className="w-4 h-4" />
                            Mes Commandes
                          </button>
                          <button 
                            onClick={() => { onLogout(); setIsUserMenuOpen(false); }}
                            className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl transition-all text-left"
                          >
                            <LogOut className="w-4 h-4" />
                            Déconnexion
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button 
                onClick={onOpenAuth}
                className="hidden sm:flex items-center gap-2 px-6 py-2.5 bg-neutral-900 text-white text-sm font-bold rounded-xl hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-200 transition-all active:scale-95"
              >
                <User className="w-4 h-4" />
                Connexion
              </button>
            )}

            <button 
              onClick={() => toast.info("Menu mobile bientôt disponible.")}
              className="lg:hidden p-2.5 text-neutral-600 hover:bg-neutral-100 rounded-xl transition-all"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};