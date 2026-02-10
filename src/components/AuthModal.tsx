import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: { name: string; email: string }) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onLogin({
        name: formData.name || 'Utilisateur Lumina',
        email: formData.email
      });
      toast.success(mode === 'login' ? 'Connexion réussie !' : 'Compte créé avec succès !');
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-950/80 backdrop-blur-xl"
          />
          
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            className="relative w-full max-w-md bg-white rounded-[3rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)] overflow-hidden"
          >
            <div className="p-10">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <h2 className="text-3xl font-black text-neutral-900 tracking-tight">
                    {mode === 'login' ? 'Bienvenue' : 'Créer un compte'}
                  </h2>
                  <p className="text-neutral-500 mt-2 text-sm">
                    {mode === 'login' 
                      ? 'Heureux de vous revoir sur Lumina Digital.' 
                      : 'Rejoignez la communauté des créateurs.'}
                  </p>
                </div>
                <button onClick={onClose} className="p-3 hover:bg-neutral-100 rounded-2xl transition-all">
                  <X className="w-6 h-6 text-neutral-900" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {mode === 'register' && (
                  <div className="relative group">
                    <User className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5 group-focus-within:text-indigo-600 transition-colors" />
                    <input
                      type="text"
                      required
                      placeholder="Nom complet"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-14 pr-6 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:outline-none focus:border-indigo-600 transition-all font-medium"
                    />
                  </div>
                )}

                <div className="relative group">
                  <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5 group-focus-within:text-indigo-600 transition-colors" />
                  <input
                    type="email"
                    required
                    placeholder="Adresse e-mail"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-14 pr-6 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:outline-none focus:border-indigo-600 transition-all font-medium"
                  />
                </div>

                <div className="relative group">
                  <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5 group-focus-within:text-indigo-600 transition-colors" />
                  <input
                    type="password"
                    required
                    placeholder="Mot de passe"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pl-14 pr-6 py-5 bg-neutral-50 border-2 border-neutral-100 rounded-2xl focus:outline-none focus:border-indigo-600 transition-all font-medium"
                  />
                </div>

                {mode === 'login' && (
                  <div className="flex justify-end">
                    <button type="button" className="text-xs font-black text-indigo-600 hover:text-indigo-700 uppercase tracking-widest">
                      Mot de passe oublié ?
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-5 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50"
                >
                  {isLoading ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <>
                      {mode === 'login' ? 'Se connecter' : "S'inscrire"}
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-10 pt-10 border-t border-neutral-100 text-center">
                <p className="text-neutral-500 text-sm">
                  {mode === 'login' ? "Vous n'avez pas de compte ?" : "Vous avez déjà un compte ?"}
                  <button
                    onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                    className="ml-2 font-black text-indigo-600 hover:text-indigo-700 underline"
                  >
                    {mode === 'login' ? "S'inscrire" : "Se connecter"}
                  </button>
                </p>
                
                <div className="mt-8 flex items-center justify-center gap-2 text-neutral-400">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Connexion Sécurisée</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};