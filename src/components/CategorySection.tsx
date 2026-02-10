import React from 'react';
import { ProductCard } from './ProductCard';
import { products } from '../data/products';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, Briefcase, Palette, GraduationCap, Code } from 'lucide-react';

interface CategorySectionProps {
  onAddToCart: (product: any) => void;
  onPreview: (product: any) => void;
  activeCategory: string;
  setActiveCategory: (id: string) => void;
}

const categories = [
  { id: 'all', label: 'Tout Explorer', icon: LayoutGrid },
  { id: 'business', label: 'Business', icon: Briefcase },
  { id: 'design', label: 'Design', icon: Palette },
  { id: 'education', label: 'Éducation', icon: GraduationCap },
  { id: 'software', label: 'Logiciels', icon: Code },
];

export const CategorySection: React.FC<CategorySectionProps> = ({ 
  onAddToCart, 
  onPreview,
  activeCategory, 
  setActiveCategory 
}) => {
  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section className="py-24 bg-neutral-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black text-neutral-900 mb-6 tracking-tight">
              Catalogue <span className="text-indigo-600">Premium</span>
            </h2>
            <p className="text-lg text-neutral-500 leading-relaxed">
              Une sélection méticuleuse des meilleurs produits digitaux pour transformer votre manière de travailler et de créer.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold transition-all active:scale-95 ${
                    activeCategory === cat.id 
                      ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100 border-2 border-indigo-600' 
                      : 'bg-white text-neutral-500 border-2 border-neutral-100 hover:border-indigo-200 hover:text-indigo-600'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${activeCategory === cat.id ? 'text-white' : 'text-neutral-400'}`} />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart} 
                onPreview={onPreview}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};