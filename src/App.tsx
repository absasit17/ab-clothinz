/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Volume2, VolumeX } from 'lucide-react';

// Sub-components
import Cursor from './components/Cursor';
import Loader from './components/Loader';
import BrandIntro from './components/BrandIntro';
import Navbar from './components/Navbar';
import CinematicHero from './components/CinematicHero';
import BrandStory from './components/BrandStory';
import ProductPedestal from './components/ProductPedestal';
import CollectionGrid from './components/CollectionGrid';
import VideoBanner from './components/VideoBanner';
import QuickViewModal from './components/QuickViewModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import AdminDashboardModal from './components/AdminDashboardModal';

// Types and mock data
import { Product, CartItem } from './types';
import { BoutiqueAmbientSynth } from './utils/audio';
import { supabase } from './utils/supabase';

// Single instance of synthesizer to ensure stability across hot-reloads and transitions
const ambientSynth = new BoutiqueAmbientSynth();

export default function App() {
  const [introState, setIntroState] = useState<'loading' | 'brandIntro' | 'main'>('loading');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [notification, setNotification] = useState<string | null>(null);
  const [showCursor, setShowCursor] = useState(false);

  // Authentication & Admin States
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Monitor Auth sessions
  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUserEmail(session?.user?.email || null);
    });

    // Listen to changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email || null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    triggerNotification('Signed out from Atelier');
  };

  // Load persistent cart
  useEffect(() => {
    const stored = localStorage.getItem('ab_couture_cart');
    if (stored) {
      try {
        setCartItems(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse cart items', e);
      }
    }
  }, []);

  // Save cart
  const saveCart = (newCart: CartItem[]) => {
    setCartItems(newCart);
    localStorage.setItem('ab_couture_cart', JSON.stringify(newCart));
  };

  const triggerNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleAddToCart = (product: Product, size: string, color: { name: string; hex: string }) => {
    const itemId = `${product.id}-${size}-${color.name}`;
    const existing = cartItems.find((item) => item.id === itemId);

    if (existing) {
      const updated = cartItems.map((item) =>
        item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
      );
      saveCart(updated);
    } else {
      const newItem: CartItem = {
        id: itemId,
        product,
        size,
        color,
        quantity: 1,
      };
      saveCart([...cartItems, newItem]);
    }
    triggerNotification(`"${product.name}" [SIZE ${size}] RESERVED`);
  };

  const handleQuickAddToCart = (product: Product) => {
    const size = product.sizes[1] || 'S';
    const color = product.colors[0];
    handleAddToCart(product, size, color);
  };

  const handleUpdateQuantity = (id: string, amount: number) => {
    const updated = cartItems.map((item) => {
      if (item.id === id) {
        const nextQty = item.quantity + amount;
        return { ...item, quantity: nextQty < 1 ? 1 : nextQty };
      }
      return item;
    });
    saveCart(updated);
  };

  const handleRemoveItem = (id: string) => {
    const updated = cartItems.filter((item) => item.id !== id);
    saveCart(updated);
    triggerNotification('PIECE DISMISSED FROM BAG');
  };

  const handleOrderSuccess = () => {
    saveCart([]); // Clear cart
    triggerNotification('RESERVATION COUTURE ADMITTED');
  };

  const toggleMusic = () => {
    if (isMusicPlaying) {
      ambientSynth.stop();
      setIsMusicPlaying(false);
      triggerNotification('ATELIER SOUNDSCAPE MUTED');
    } else {
      ambientSynth.start();
      setIsMusicPlaying(true);
      triggerNotification('ATELIER SOUNDSCAPE CHORDS SWELLING');
    }
  };

  const handleIntroComplete = (enableAudio: boolean) => {
    setIntroState('main');
    setShowCursor(true);
    if (enableAudio) {
      ambientSynth.start();
      setIsMusicPlaying(true);
      triggerNotification('SOUND SYSTEM INITIALIZED');
    } else {
      triggerNotification('SILENT GALLERY PREPARED');
    }
  };

  useEffect(() => {
    return () => {
      // Clean up synth audio node on unmount
      ambientSynth.stop();
    };
  }, []);

  const handleScrollTo = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      {/* Background grain texture */}
      <div className="film-grain" />

      {/* Floating Precision Cursors */}
      <Cursor show={showCursor} />

      <AnimatePresence mode="wait">
        {introState === 'loading' && (
          <Loader key="loader" onComplete={() => setIntroState('brandIntro')} />
        )}

        {introState === 'brandIntro' && (
          <BrandIntro 
            key="intro" 
            onComplete={handleIntroComplete} 
            onEnterReady={() => setShowCursor(true)} 
          />
        )}

        {introState === 'main' && (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="min-h-screen bg-neutral-950 text-white relative flex flex-col"
          >
            {/* Minimalist Header Nav */}
            <Navbar
              cartCount={cartCount}
              onOpenCart={() => setIsCartOpen(true)}
              onOpenMenu={() => setIsMenuOpen(true)}
              userEmail={userEmail}
              onOpenAuth={() => setIsAuthOpen(true)}
              onLogout={handleLogout}
              onOpenAdmin={() => setIsAdminOpen(true)}
            />

            {/* Main Luxury Film Modules */}
            <main className="flex-1">
              <CinematicHero onExploreClick={() => handleScrollTo('collections')} />
              <BrandStory />
              <ProductPedestal onAddToCart={handleAddToCart} />
              <VideoBanner />
              <CollectionGrid
                onProductClick={(prod) => setSelectedProduct(prod)}
                onQuickAddToCart={handleQuickAddToCart}
              />
            </main>

            {/* Custom Footer */}
            <Footer />

            {/* Micro Notifications popup */}
            <AnimatePresence>
              {notification && (
                <motion.div
                  initial={{ opacity: 0, y: 50, x: '-50%' }}
                  animate={{ opacity: 1, y: 0, x: '-50%' }}
                  exit={{ opacity: 0, y: 20, x: '-50%' }}
                  className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] glass-card border border-white/20 px-6 py-3.5 rounded-full flex items-center gap-3 shadow-2xl backdrop-blur-md"
                >
                  <Sparkles size={13} className="text-white/60 animate-pulse" />
                  <span className="text-[10px] font-mono tracking-widest text-zinc-100 uppercase font-medium">
                    {notification}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Floating Boutique Ambient Audio Player */}
            <div className="fixed bottom-10 left-6 md:left-12 z-[100] flex items-center gap-3 bg-neutral-900/75 backdrop-blur-md border border-white/10 px-4 py-2.5 rounded-full select-none shadow-xl">
              <button 
                onClick={toggleMusic}
                className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25 text-white transition-all"
                aria-label="Toggle soundscape"
              >
                {isMusicPlaying ? <Volume2 size={13} className="text-gold-400 animate-pulse" /> : <VolumeX size={13} className="text-zinc-500" />}
              </button>
              <div className="flex flex-col items-start leading-none gap-0.5 pr-1 text-left">
                <span className="text-[7px] font-mono tracking-widest text-gold-400 font-bold uppercase">ATELIER SOUND</span>
                <span className="text-[8px] font-mono tracking-widest text-zinc-400 uppercase font-medium">
                  {isMusicPlaying ? 'ACTIVE' : 'MUTED'}
                </span>
              </div>
              {isMusicPlaying && (
                <div className="flex items-end gap-0.5 h-3 px-1">
                  <div className="w-[1.5px] bg-gold-400 soundwave-bar origin-bottom" style={{ animationDelay: '0.1s' }} />
                  <div className="w-[1.5px] bg-gold-400 soundwave-bar origin-bottom" style={{ animationDelay: '0.3s' }} />
                  <div className="w-[1.5px] bg-gold-400 soundwave-bar origin-bottom" style={{ animationDelay: '0.2s' }} />
                  <div className="w-[1.5px] bg-gold-400 soundwave-bar origin-bottom" style={{ animationDelay: '0.5s' }} />
                </div>
              )}
            </div>

            {/* Overlay Portals */}
            <CartDrawer
              isOpen={isCartOpen}
              onClose={() => setIsCartOpen(false)}
              cartItems={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onCheckoutClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
            />

            <CheckoutModal
              isOpen={isCheckoutOpen}
              onClose={() => setIsCheckoutOpen(false)}
              cartItems={cartItems}
              onOrderSuccess={handleOrderSuccess}
            />

            <QuickViewModal
              product={selectedProduct}
              onClose={() => setSelectedProduct(null)}
              onAddToCart={handleAddToCart}
            />

            <AuthModal
              isOpen={isAuthOpen}
              onClose={() => setIsAuthOpen(false)}
              onSuccess={(email) => {
                triggerNotification(`Welcome to Atelier, ${email.split('@')[0]}`);
              }}
            />

            <AdminDashboardModal
              isOpen={isAdminOpen}
              onClose={() => setIsAdminOpen(false)}
              currentUserEmail={userEmail || ''}
            />

            {/* Fully connected MegaMenu */}
            {isMenuOpen && (
              <div className="z-[9999] relative">
                <Navbar
                  cartCount={cartCount}
                  onOpenCart={() => {
                    setIsMenuOpen(false);
                    setIsCartOpen(true);
                  }}
                  onOpenMenu={() => setIsMenuOpen(true)}
                  userEmail={userEmail}
                  onOpenAuth={() => {
                    setIsMenuOpen(false);
                    setIsAuthOpen(true);
                  }}
                  onLogout={handleLogout}
                  onOpenAdmin={() => {
                    setIsMenuOpen(false);
                    setIsAdminOpen(true);
                  }}
                />
                <div className="fixed inset-0 bg-black/50 z-[9998]" onClick={() => setIsMenuOpen(false)} />
                <div className="fixed inset-y-0 right-0 w-full max-w-full md:max-w-4xl z-[9999] bg-neutral-950/85 backdrop-blur-2xl border-l border-white/10 shadow-2xl">
                  <div className="absolute top-6 right-6 z-[10000]">
                    <button
                      onClick={() => setIsMenuOpen(false)}
                      className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10 hover:border-red-500 hover:bg-red-500/10 text-zinc-400 hover:text-red-500 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  
                  {/* Grid layout for full menu */}
                  <div className="h-full flex flex-col md:flex-row">
                    <div className="hidden md:block w-1/2 h-full bg-black/20 relative overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center opacity-40 grayscale"
                        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-neutral-950" />
                      <div className="absolute bottom-12 left-12">
                        <span className="text-[9px] font-mono tracking-widest text-zinc-400 block mb-1">AB COLLECTION</span>
                        <h4 className="text-xl font-serif text-white tracking-widest uppercase">THE ATELIER ARCHIVE</h4>
                      </div>
                    </div>
                    
                    <div className="w-full md:w-1/2 h-full p-12 flex flex-col justify-between bg-transparent pt-24 md:pt-12">
                      <div className="flex flex-col gap-6 md:gap-8 my-auto pl-4">
                        {[
                          { label: 'RUNWAY SHOW', target: 'hero' },
                          { label: 'ARCHIVE COLLECTIONS', target: 'collections' },
                          { label: '360° ATELIER SHOWCASE', target: 'pedestal' },
                          { label: 'BRAND HERITAGE', target: 'story' },
                        ].map((m, index) => (
                          <button
                            key={m.label}
                            onClick={() => {
                              handleScrollTo(m.target);
                              setIsMenuOpen(false);
                            }}
                            className="text-left text-2xl md:text-3xl font-serif text-zinc-300 hover:text-white hover:translate-x-3 transition-all tracking-widest flex items-center gap-4"
                          >
                            <span className="text-xs font-mono text-white/55">0{index + 1}</span>
                            <span>{m.label}</span>
                          </button>
                        ))}
                      </div>
 
                      <div className="flex items-center justify-between text-[9px] font-mono text-zinc-600 border-t border-white/10 pt-6">
                        <span>EST. 2026</span>
                        <span>MILAN ⎯ LONDON ⎯ TOKYO</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
