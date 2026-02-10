import React from 'react';
import { ShoppingCart, Star, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: any;
  onAddToCart: (product: any) => void;
  onPreview: (product: any) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onPreview }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group bg-white rounded-[2.5rem] border border-neutral-100 overflow-hidden hover:shadow-[0_20px_50px_rgba(79,70,229,0.1)] transition-all duration-500"
    >
      <div className="relative aspect-[4/3] overflow-hidden m-3 rounded-[2rem]">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex items-center justify-center">
          <button 
            onClick={() => onPreview(product)}
            className="p-4 bg-white/90 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:bg-white text-indigo-600 shadow-xl"
            title="Aperçu du produit"
          >
            <ArrowUpRight className="w-6 h-6" />
          </button>
        </div>
        <div className="absolute top-4 left-4">
          <span className="px-4 py-1.5 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg">
            {product.tag}
          </span>
        </div>
      </div>
      
      <div className="p-7 pt-2">
        <div className="flex items-center gap-1.5 mb-4">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-3 h-3 ${i < 4 ? 'text-amber-400 fill-amber-400' : 'text-neutral-200'}`} />
            ))}
          </div>
          <span className="text-[10px] text-neutral-400 font-black uppercase tracking-wider">(24 avis)</span>
        </div>
        
        <h3 
          className="text-xl font-black text-neutral-900 mb-3 line-clamp-1 leading-tight group-hover:text-indigo-600 transition-colors cursor-pointer"
          onClick={() => onPreview(product)}
        >
          {product.title}
        </h3>
        <p className="text-sm text-neutral-500 mb-8 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-neutral-50">
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1">Prix Promo</span>
            <span className="text-2xl font-black text-neutral-900 tracking-tighter">
              {product.price.toLocaleString()} <span className="text-xs">FCFA</span>
            </span>
          </div>
          <button 
            onClick={() => onAddToCart(product)}
            className="group/btn relative h-14 w-14 bg-neutral-900 text-white rounded-2xl flex items-center justify-center hover:bg-indigo-600 transition-all active:scale-90 shadow-xl shadow-neutral-100 hover:shadow-indigo-200"
          >
            <ShoppingCart className="w-6 h-6 relative z-10 group-hover/btn:scale-110 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};