/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingCart, Sparkles, Check, Heart } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data/fashionData';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: { name: string; hex: string }) => void;
}

export default function QuickViewModal({ product, onClose, onAddToCart }: QuickViewModalProps) {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'S');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [isAdded, setIsAdded] = useState(false);
  const [zoomScale, setZoomScale] = useState(false);

  // Filter recommendations - suggest items in the same collection, or general featured items
  const recommendations = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 2);

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.95, y: 30 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 30 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-5xl bg-neutral-950/85 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden glass-card flex flex-col lg:flex-row shadow-2xl my-8"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="hover-close absolute top-6 right-6 z-50 w-10 h-10 rounded-full glass-card hover:border-red-500 hover:bg-red-500/15 text-zinc-400 hover:text-red-500 flex items-center justify-center transition-colors"
            aria-label="Close modal"
          >
            <X size={16} />
          </button>

          {/* Left: Product Images with zoom (50% width) */}
          <div className="w-full lg:w-1/2 relative bg-neutral-900/45 border-r border-white/10 aspect-square lg:aspect-auto min-h-[400px] flex items-center justify-center overflow-hidden">
            <motion.div
              animate={{ scale: zoomScale ? 1.5 : 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              onClick={() => setZoomScale(!zoomScale)}
              className="w-full h-full cursor-zoom-in"
            >
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Floating zoom indicator helper */}
            <div className="absolute bottom-6 left-6 z-20 glass-card px-4 py-2 rounded-full text-[8px] font-mono tracking-widest text-zinc-300 pointer-events-none select-none">
              {zoomScale ? 'CLICK IMAGE TO ZOOM OUT' : 'CLICK IMAGE TO ZOOM IN 1.5X'}
            </div>
          </div>

          {/* Right: Specifications & AI suggestions (50% width) */}
          <div className="w-full lg:w-1/2 p-8 md:p-12 flex flex-col justify-between max-h-[90vh] overflow-y-auto">
            
            {/* Upper part */}
            <div>
              <span className="text-[10px] font-mono tracking-[0.4em] text-zinc-400 uppercase">
                COUTURE ARCHIVE ⎯ {product.category}
              </span>
              <h3 className="text-2.5xl md:text-3.5xl font-serif text-white tracking-widest font-bold mt-2">
                {product.name}
              </h3>
              <span className="text-base font-mono text-zinc-300 tracking-wider mt-3 inline-block">
                ${product.price.toLocaleString()} USD
              </span>

              {/* Separator */}
              <div className="w-full h-[1px] bg-white/10 my-6" />

              {/* Description */}
              <p className="text-xs text-zinc-400 font-sans tracking-wide leading-relaxed font-light">
                {product.description}
              </p>

              {/* Details table */}
              <div className="mt-6 glass-card rounded-xl p-4.5 space-y-2.5">
                <div className="flex justify-between text-[11px] font-light">
                  <span className="text-zinc-500">Fabric</span>
                  <span className="text-zinc-300">{product.details.fabric}</span>
                </div>
                <div className="flex justify-between text-[11px] font-light">
                  <span className="text-zinc-500">Care</span>
                  <span className="text-zinc-300">{product.details.care}</span>
                </div>
                <div className="flex justify-between text-[11px] font-light">
                  <span className="text-zinc-500">Atelier Origin</span>
                  <span className="text-zinc-300">{product.details.origin}</span>
                </div>
              </div>

              {/* Selection Options */}
              <div className="mt-8 space-y-6">
                {/* Size */}
                <div>
                  <span className="text-[9px] font-mono text-zinc-500 tracking-widest uppercase block mb-3">
                    SIZE: {selectedSize}
                  </span>
                  <div className="flex gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-9 h-9 rounded-full text-xs font-mono border transition-all ${
                          selectedSize === size
                            ? 'bg-white text-black border-white font-bold'
                            : 'bg-transparent border-white/10 text-zinc-400 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color */}
                <div>
                  <span className="text-[9px] font-mono text-zinc-500 tracking-widest uppercase block mb-3">
                    COLORWAY: {selectedColor.name}
                  </span>
                  <div className="flex gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color)}
                        className={`w-6.5 h-6.5 rounded-full flex items-center justify-center border transition-all ${
                          selectedColor.name === color.name
                            ? 'border-white scale-110'
                            : 'border-white/10 hover:border-white/40'
                        }`}
                        style={{ backgroundColor: color.hex }}
                      >
                        {selectedColor.name === color.name && (
                          <div className="w-1 h-1 bg-white rounded-full mix-blend-difference" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* AI-Powered Recommendations segment */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles size={11} className="text-zinc-400" />
                  <span className="text-[9px] font-mono tracking-[0.25em] text-zinc-400 uppercase pl-0.5">
                    ATELIER OUTFIT SUGGESTER
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  {recommendations.map((rec) => (
                    <div
                      key={rec.id}
                      className="flex items-center gap-3 p-2 border border-white/10 glass-card rounded-xl"
                    >
                      <img
                        src={rec.image}
                        alt={rec.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-16 object-cover rounded-md border border-white/10"
                      />
                      <div className="flex flex-col">
                        <span className="text-[10px] font-sans font-medium text-white truncate max-w-[100px]">
                          {rec.name}
                        </span>
                        <span className="text-[9px] font-mono text-zinc-500 mt-0.5">
                          ${rec.price.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="mt-10">
              <button
                onClick={handleAdd}
                className={`cta-button hover-magnetic w-full py-4 rounded-full font-sans font-semibold tracking-widest text-xs uppercase flex items-center justify-center gap-3 transition-all ${
                  isAdded
                    ? 'bg-emerald-500 text-white border-emerald-500 shadow-lg shadow-emerald-500/10'
                    : 'bg-transparent text-white'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check size={14} className="animate-bounce" /> ADDED TO CART
                  </>
                ) : (
                  <>
                    <ShoppingCart size={14} /> ADD TO CART
                  </>
                )}
              </button>
            </div>

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
