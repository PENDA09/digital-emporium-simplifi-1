import React, { useState, useRef, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategorySection } from './components/CategorySection';
import { Footer } from './components/Footer';
import { Cart } from './components/Cart';
import { CheckoutModal } from './components/CheckoutModal';
import { AuthModal } from './components/AuthModal';
import { ProductPreviewModal } from './components/ProductPreviewModal';
import { Toaster, toast } from 'sonner';
import { AnimatePresence, motion } from 'framer-motion';
import { Zap, ShieldCheck, Globe, ArrowRight } from 'lucide-react';

interface User {
  name: string;
  email: string;
}

const App: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [user, setUser] = useState<User | null>(null);
  
  // Persistent Cart Logic
  const [cartItems, setCartItems] = useState<any[]>(() => {
    const saved = localStorage.getItem('lumina_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeCategory, setActiveCategory] = useState('all');
  
  const catalogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem('lumina_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Check for saved user
  useEffect(() => {
    const savedUser = localStorage.getItem('lumina_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCategorySelect = (categoryId: string) => {
    setActiveCategory(categoryId);
    scrollToCatalog();
  };

  const addToCart = (product: any) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    toast.success(`${product.title} ajouté au panier`);
    setIsCartOpen(true);
  };

  const handlePreview = (product: any) => {
    setSelectedProduct(product);
    setIsPreviewOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('lumina_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('lumina_user');
    toast.info("Vous avez été déconnecté.");
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Félicitations ! Vous êtes inscrit à la newsletter.");
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar 
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)} 
        onCategorySelect={handleCategorySelect}
        user={user}
        onLogout={handleLogout}
        onOpenAuth={() => setIsAuthOpen(true)}
      />
      
      <main>
        <Hero onExplore={scrollToCatalog} />
        
        <div ref={catalogRef}>
          <CategorySection 
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            onAddToCart={addToCart} 
            onPreview={handlePreview}
          />
        </div>
        
        {/* Why Choose Us Section */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-neutral-200 to-transparent" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-4xl md:text-5xl font-black text-neutral-900 mb-6 tracking-tight">L'Expérience <span className="text-indigo-600">Lumina</span></h2>
              <p className="text-lg text-neutral-500">Nous redéfinissons la consommation de produits numériques avec une plateforme pensée pour les créateurs exigeants.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {[
                {
                  icon: Zap,
                  title: "Accès Instantané",
                  desc: "Zéro délai. Vos fichiers sont disponibles immédiatement après le paiement, 24h/24 et 7j/7.",
                  color: "indigo"
                },
                {
                  icon: ShieldCheck,
                  title: "Sécurité Garantie",
                  desc: "Chaque transaction est cryptée et sécurisée. Vos données personnelles restent strictement confidentielles.",
                  color: "violet"
                },
                {
                  icon: Globe,
                  title: "Support Dédié",
                  desc: "Une équipe d'experts à votre écoute pour vous accompagner dans l'utilisation de vos ressources.",
                  color: "blue"
                }
              ].map((feature, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group p-10 rounded-[3rem] bg-neutral-50 hover:bg-white border border-transparent hover:border-neutral-100 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] transition-all duration-500"
                >
                  <div className={`w-16 h-16 rounded-2xl bg-${feature.color}-50 text-${feature.color}-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black mb-4 text-neutral-900">{feature.title}</h3>
                  <p className="text-neutral-500 leading-relaxed mb-8">{feature.desc}</p>
                  <button 
                    onClick={() => toast.info(`Plus d'informations sur ${feature.title} bientôt disponibles.`)}
                    className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-indigo-600 group-hover:gap-4 transition-all"
                  >
                    En savoir plus
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="pb-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="relative bg-neutral-900 rounded-[3.5rem] p-12 lg:p-24 overflow-hidden">
              <div className="absolute top-0 right-0 w-[40%] h-full bg-indigo-600/20 blur-[100px] rounded-full" />
              <div className="absolute bottom-0 left-0 w-[40%] h-full bg-violet-600/10 blur-[100px] rounded-full" />
              
              <div className="relative z-10 max-w-2xl">
                <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter leading-tight">
                  Ne manquez aucune <br />
                  <span className="text-indigo-400">Pépite Digitale</span>
                </h2>
                <p className="text-xl text-neutral-400 mb-12">
                  Inscrivez-vous à notre newsletter pour recevoir des offres exclusives et découvrir les nouveaux outils avant tout le monde.
                </p>
                <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-4">
                  <input 
                    type="email" 
                    required
                    placeholder="votre@email.com" 
                    className="flex-1 px-8 py-5 bg-white/5 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-indigo-500 transition-all font-medium"
                  />
                  <button 
                    type="submit"
                    className="px-10 py-5 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-900/20 active:scale-95 whitespace-nowrap"
                  >
                    Rejoindre maintenant
                  </button>
                </form>
                <p className="mt-6 text-sm text-neutral-500 font-medium">Rejoignez plus de 5,000+ créateurs digitaux déjà inscrits.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <AnimatePresence>
        {isCartOpen && (
          <Cart
            items={cartItems}
            onClose={() => setIsCartOpen(false)}
            onRemove={removeFromCart}
            onUpdateQuantity={updateQuantity}
            onCheckout={() => {
              if (!user) {
                toast.error("Veuillez vous connecter pour finaliser votre achat.");
                setIsCartOpen(false);
                setIsAuthOpen(true);
                return;
              }
              setIsCartOpen(false);
              setIsCheckoutOpen(true);
            }}
            total={cartTotal}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCheckoutOpen && (
          <CheckoutModal
            total={cartTotal}
            onClose={() => setIsCheckoutOpen(false)}
            onSuccess={() => {
              setCartItems([]);
              setIsCheckoutOpen(false);
            }}
          />
        )}
      </AnimatePresence>

      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={handleLogin}
      />

      <ProductPreviewModal
        isOpen={isPreviewOpen}
        product={selectedProduct}
        onClose={() => setIsPreviewOpen(false)}
        onAddToCart={addToCart}
      />

      <Toaster position="bottom-right" richColors theme="light" />
    </div>
  );
};

export default App;