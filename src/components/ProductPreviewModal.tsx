import React from 'react';
import { X, ShoppingCart, CheckCircle2, Star, ShieldCheck, Globe, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProductPreviewModalProps {
  product: any;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: any) => void;
}

export const ProductPreviewModal: React.FC<ProductPreviewModalProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
}) => {
  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-900/80 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-5xl bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-10 p-2 bg-white/90 backdrop-blur-md rounded-full text-neutral-900 hover:bg-neutral-100 transition-colors shadow-lg border border-neutral-100"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Column: Image & Highlights */}
            <div className="md:w-1/2 relative bg-neutral-50 overflow-y-auto hidden md:block">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-auto object-cover aspect-square"
              />
              <div className="p-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white rounded-2xl border border-neutral-100">
                    <Zap className="w-6 h-6 text-indigo-600 mb-2" />
                    <h4 className="text-sm font-black text-neutral-900">Instantané</h4>
                    <p className="text-xs text-neutral-500">Livraison immédiate</p>
                  </div>
                  <div className="p-4 bg-white rounded-2xl border border-neutral-100">
                    <ShieldCheck className="w-6 h-6 text-indigo-600 mb-2" />
                    <h4 className="text-sm font-black text-neutral-900">Sécurisé</h4>
                    <p className="text-xs text-neutral-500">Paiement 100% sûr</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Details */}
            <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto">
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-4 py-1.5 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg">
                    {product.tag}
                  </span>
                  <span className="text-sm font-medium text-neutral-400">| {product.category}</span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-black text-neutral-900 mb-4 tracking-tight leading-tight">
                  {product.title}
                </h2>

                <div className="flex items-center gap-2 mb-6">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < 4 ? 'text-amber-400 fill-amber-400' : 'text-neutral-200'}`} />
                    ))}
                  </div>
                  <span className="text-sm text-neutral-500 font-medium">4.8 (120+ avis clients)</span>
                </div>

                <div className="prose prose-neutral">
                  <p className="text-lg text-neutral-600 leading-relaxed">
                    {product.fullDescription || product.description}
                  </p>
                </div>
              </div>

              {/* Mobile Image */}
              <div className="md:hidden mb-8 rounded-2xl overflow-hidden border border-neutral-100 shadow-sm">
                 <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-auto object-cover aspect-video"
                />
              </div>

              {product.features && (
                <div className="mb-10">
                  <h3 className="text-sm font-black text-neutral-900 uppercase tracking-widest mb-4">Ce qui est inclus</h3>
                  <div className="grid gap-3">
                    {product.features.map((feature: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-neutral-600 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="sticky bottom-0 bg-white pt-6 pb-2 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <span className="text-xs font-black text-neutral-400 uppercase tracking-widest block mb-1">Prix de la licence</span>
                  <span className="text-4xl font-black text-neutral-900 tracking-tighter">
                    {product.price.toLocaleString()} <span className="text-sm">FCFA</span>
                  </span>
                </div>
                
                <button
                  onClick={() => {
                    onAddToCart(product);
                    onClose();
                  }}
                  className="w-full sm:w-auto px-10 py-5 bg-neutral-900 text-white font-black rounded-2xl flex items-center justify-center gap-3 hover:bg-indigo-600 transition-all active:scale-95 shadow-xl shadow-neutral-200 hover:shadow-indigo-200"
                >
                  <ShoppingCart className="w-6 h-6" />
                  Ajouter au panier
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};