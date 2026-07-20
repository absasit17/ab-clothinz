/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Plus, Eye, Check } from 'lucide-react';
import { PRODUCTS } from '../data/fashionData';
import { Product } from '../types';

interface CollectionGridProps {
  onProductClick: (product: Product) => void;
  onQuickAddToCart: (product: Product) => void;
}

export default function CollectionGrid({ onProductClick, onQuickAddToCart }: CollectionGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [addedItems, setAddedItems] = useState<string[]>([]);

  const categories = ['All', 'Outerwear', 'Dresses', 'Sweaters', 'Suits'];

  const filteredProducts = activeCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeCategory);

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAddToCart(product);
    setAddedItems((prev) => [...prev, product.id]);
    setTimeout(() => {
      setAddedItems((prev) => prev.filter((id) => id !== product.id));
    }, 2000);
  };

  return (
    <section id="collections" className="bg-neutral-950 py-24 md:py-36 overflow-hidden border-t border-neutral-900 select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header & Category Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono tracking-[0.45em] text-zinc-400 uppercase">
              THE COLLECTION
            </span>
            <h2 className="text-3xl md:text-5xl font-serif tracking-[0.1em] text-white mt-4 font-bold">
              FEATURED PIECES
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[10px] font-mono tracking-widest uppercase px-6 py-2.5 rounded-full transition-all border ${
                  activeCategory === cat
                    ? 'bg-white text-black border-white font-bold'
                    : 'bg-transparent border-white/10 text-zinc-400 hover:border-white/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((prod, index) => {
              const isWishlisted = wishlist.includes(prod.id);
              const isAdded = addedItems.includes(prod.id);

              return (
                <motion.div
                  key={prod.id}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.7, delay: index * 0.08 }}
                  className="group relative flex flex-col cursor-pointer"
                  onClick={() => onProductClick(prod)}
                >
                  
                  {/* Image Canvas with hover dual-image switch */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-neutral-900 border border-white/10 shadow-xl mb-6">
                    
                    {/* Primary Image */}
                    <img
                      src={prod.image}
                      alt={prod.name}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover transition-all duration-[1.2s] ease-out group-hover:scale-105 group-hover:opacity-0"
                    />

                    {/* Secondary Detail Image on Hover */}
                    <img
                      src={prod.hoverImage}
                      alt={`${prod.name} Hover`}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-[1.2s] ease-out group-hover:scale-102 group-hover:opacity-100"
                    />

                    {/* Subtle Lighting overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-transparent pointer-events-none z-10" />

                    {/* Quick Action Overlays on Hover */}
                    
                    {/* Wishlist Button */}
                    <button
                      onClick={(e) => toggleWishlist(prod.id, e)}
                      className="hover-magnetic absolute top-4 right-4 z-25 w-9 h-9 rounded-full glass-card hover:bg-white/10 flex items-center justify-center text-white transition-all scale-90 md:scale-100"
                      aria-label="Add to wishlist"
                    >
                      <Heart
                        size={14}
                        className={`transition-all duration-300 ${
                          isWishlisted
                            ? 'fill-red-500 text-red-500 scale-125'
                            : 'text-zinc-300 hover:text-red-400'
                        }`}
                      />
                    </button>

                    {/* Explore Quick-view Overlay Button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 bg-black/25 backdrop-blur-[3px] z-20">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="hover-view bg-white text-black text-[10px] font-sans font-bold tracking-widest uppercase py-3.5 px-8 rounded-full flex items-center gap-2 shadow-2xl transition-all"
                      >
                        <Eye size={12} /> QUICK COUTURE
                      </motion.div>
                    </div>

                    {/* Bottom rapid Quick-Add strip */}
                    <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-3 group-hover:translate-y-0">
                      <span className="text-[9px] font-mono tracking-widest text-zinc-300 glass-card px-3 py-1.5 rounded-full">
                        SIZE: S M L
                      </span>
                      <button
                        onClick={(e) => handleQuickAdd(prod, e)}
                        className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all ${
                          isAdded
                            ? 'bg-emerald-500 border-emerald-500 text-white'
                            : 'bg-white hover:bg-zinc-200 border-white text-black'
                        }`}
                        aria-label="Quick Add to Cart"
                      >
                        {isAdded ? <Check size={14} /> : <Plus size={14} />}
                      </button>
                    </div>

                    {/* Limited couture release badge */}
                    {index % 3 === 0 && (
                      <div className="absolute top-4 left-4 z-25 glass-card border border-white/20 text-white text-[7px] font-mono tracking-[0.25em] font-bold uppercase px-3 py-1.5 rounded-md shadow-lg pl-[0.25em]">
                        ARCHIVE ONLY
                      </div>
                    )}
                  </div>

                  {/* Item Description block */}
                  <div className="flex flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-sm md:text-base font-serif text-white tracking-wider group-hover:text-zinc-300 transition-colors">
                        {prod.name}
                      </span>
                      <span className="text-sm font-mono text-zinc-400 tracking-wider">
                        ${prod.price.toLocaleString()}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className="text-[9px] font-mono text-zinc-500 tracking-wider uppercase">
                        {prod.category}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-zinc-800" />
                      <span className="text-[9px] font-mono text-zinc-500 tracking-wider">
                        0{index + 1}⎯COUTURE
                      </span>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
