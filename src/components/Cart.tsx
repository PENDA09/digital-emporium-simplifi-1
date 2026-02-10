import React from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface CartProps {
  items: any[];
  onClose: () => void;
  onRemove: (id: number) => void;
  onUpdateQuantity: (id: number, qty: number) => void;
  onCheckout: () => void;
  total: number;
}

export const Cart: React.FC<CartProps> = ({ items, onClose, onRemove, onUpdateQuantity, onCheckout, total }) => {
  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-neutral-900/60 backdrop-blur-md"
      />
      
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
      >
        <div className="p-8 border-b border-neutral-100 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-neutral-900 tracking-tight">VOTRE PANIER</h2>
            <p className="text-xs text-neutral-400 font-bold uppercase tracking-widest mt-1">{items.length} articles sélectionnés</p>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-neutral-100 rounded-2xl transition-all active:scale-90">
            <X className="w-6 h-6 text-neutral-900" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 bg-neutral-50 rounded-[2.5rem] flex items-center justify-center mb-8 rotate-12">
                <ShoppingBag className="w-12 h-12 text-neutral-200" />
              </div>
              <h3 className="text-2xl font-black text-neutral-900 mb-4">Panier vide</h3>
              <p className="text-neutral-500 mb-10 max-w-[240px]">Votre prochaine pépite digitale vous attend dans notre boutique.</p>
              <button 
                onClick={onClose}
                className="px-10 py-4 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95"
              >
                Commencer le shopping
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {items.map((item) => (
                <div key={item.id} className="group flex gap-5">
                  <div className="w-24 h-24 bg-neutral-100 rounded-[1.5rem] overflow-hidden flex-shrink-0 border border-neutral-100">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-neutral-900 line-clamp-2 pr-4">{item.title}</h4>
                      <button 
                        onClick={() => onRemove(item.id)}
                        className="text-neutral-300 hover:text-red-500 transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-indigo-600 font-black mb-4">{item.price.toLocaleString()} FCFA</p>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center bg-neutral-50 border border-neutral-100 rounded-xl overflow-hidden p-1">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 hover:bg-white hover:shadow-sm rounded-lg text-neutral-500 transition-all"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-10 text-center text-sm font-black text-neutral-900">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 hover:bg-white hover:shadow-sm rounded-lg text-neutral-500 transition-all"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-8 border-t border-neutral-100 bg-neutral-50/50 backdrop-blur-sm">
            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between">
                <span className="text-neutral-500 font-bold uppercase text-[10px] tracking-widest">Sous-total</span>
                <span className="text-lg font-bold text-neutral-900">{total.toLocaleString()} FCFA</span>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
                <span className="text-neutral-900 font-black text-sm uppercase tracking-wider">Total Final</span>
                <span className="text-3xl font-black text-indigo-600 tracking-tighter">{total.toLocaleString()} FCFA</span>
              </div>
            </div>
            <button 
              onClick={onCheckout}
              className="w-full py-5 bg-indigo-600 text-white font-black rounded-[1.5rem] hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200 flex items-center justify-center gap-3 active:scale-[0.98]"
            >
              Procéder au Paiement
              <ArrowRight className="w-5 h-5" />
            </button>
            <div className="flex items-center justify-center gap-2 mt-6 text-neutral-400">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Paiement 100% Sécurisé</span>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};