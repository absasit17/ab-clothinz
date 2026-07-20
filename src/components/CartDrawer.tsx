/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, Trash2, ArrowRight, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, amount: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckoutClick: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckoutClick,
}: CartDrawerProps) {
  
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal > 0 ? 150 : 0; // Archival delivery
  const total = subtotal + deliveryFee;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          {/* Slide-out Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300, mass: 1 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-neutral-950/85 backdrop-blur-2xl border-l border-white/10 z-50 flex flex-col justify-between shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 md:p-8 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm font-serif tracking-[0.25em] text-white uppercase font-bold">
                  YOUR BAG
                </span>
                <span className="text-[10px] font-mono text-white/80 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)} PIECES
                </span>
              </div>
              <button
                onClick={onClose}
                className="hover-close w-9 h-9 rounded-full border border-zinc-900 hover:border-red-500 hover:bg-red-500/10 text-zinc-400 hover:text-red-500 flex items-center justify-center transition-all"
                aria-label="Close cart"
              >
                <X size={14} />
              </button>
            </div>

            {/* Cart Items list */}
            <div className="flex-1 p-6 md:p-8 overflow-y-auto space-y-6">
              <AnimatePresence mode="popLayout">
                {cartItems.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-3/4 flex flex-col items-center justify-center text-center select-none"
                  >
                    <span className="text-zinc-600 text-3xl font-serif tracking-widest mb-4">EMPTY BAG</span>
                    <p className="text-xs text-zinc-500 max-w-xs font-sans tracking-wide leading-relaxed font-light">
                      You have not reserved any couture pieces yet. Browse the Archive Collections to select your wardrobe.
                    </p>
                    <button
                      onClick={onClose}
                      className="mt-8 text-[10px] font-mono tracking-widest text-gold-400 hover:text-white flex items-center gap-2 group transition-colors"
                    >
                      CONTINUE BROWSING <ArrowRight size={12} className="group-hover:translate-x-1.5 transition-transform" />
                    </button>
                  </motion.div>
                ) : (
                  cartItems.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="flex gap-4 p-4 border border-white/10 bg-white/5 rounded-2xl relative"
                    >
                      {/* Product Image */}
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-22 object-cover rounded-xl border border-white/10"
                      />

                      {/* Content block */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-4">
                            <span className="text-xs md:text-sm font-serif text-white tracking-wider truncate max-w-[150px]">
                              {item.product.name}
                            </span>
                            <span className="text-xs font-mono text-zinc-300">
                              ${(item.product.price * item.quantity).toLocaleString()}
                            </span>
                          </div>

                          <div className="flex items-center gap-2.5 mt-1 text-[9px] font-mono text-zinc-500 tracking-wider uppercase">
                            <span>SIZE: {item.size}</span>
                            <span className="w-1 h-1 rounded-full bg-zinc-800" />
                            <span className="flex items-center gap-1">
                              COLOR:
                              <span
                                className="w-2.5 h-2.5 rounded-full inline-block border border-neutral-900"
                                style={{ backgroundColor: item.color.hex }}
                              />
                            </span>
                          </div>
                        </div>

                        {/* Controls row */}
                        <div className="flex items-center justify-between mt-3">
                          {/* Quantity adjusters */}
                          <div className="flex items-center border border-white/10 bg-black/40 rounded-full px-2 py-0.5">
                            <button
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              disabled={item.quantity <= 1}
                              className="w-6 h-6 flex items-center justify-center text-zinc-500 hover:text-white disabled:opacity-35 transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={11} />
                            </button>
                            <span className="text-xs font-mono px-3 text-zinc-200 select-none">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="w-6 h-6 flex items-center justify-center text-zinc-500 hover:text-white transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus size={11} />
                            </button>
                          </div>

                          {/* Delete handle */}
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-zinc-500 hover:text-red-400 transition-colors p-1"
                            aria-label="Delete item"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer containing pricing & actions */}
            {cartItems.length > 0 && (
              <div className="p-6 md:p-8 border-t border-white/10 bg-white/5">
                <div className="space-y-3.5 mb-8">
                  <div className="flex justify-between text-xs font-sans font-light text-zinc-400">
                    <span>Couture Subtotal</span>
                    <span className="font-mono text-zinc-200">${subtotal.toLocaleString()} USD</span>
                  </div>
                  <div className="flex justify-between text-xs font-sans font-light text-zinc-400">
                    <span>Archival Courier & Insurance</span>
                    <span className="font-mono text-zinc-200">${deliveryFee.toLocaleString()} USD</span>
                  </div>
                  <div className="w-full h-[1px] bg-white/10 my-2" />
                  <div className="flex justify-between text-sm font-sans font-semibold text-white">
                    <span>GRAND TOTAL</span>
                    <span className="font-mono text-white text-base font-bold">${total.toLocaleString()} USD</span>
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  {/* Secure white-glove Courier reassurance */}
                  <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl p-3 text-[9px] font-mono tracking-wide text-white/70">
                    <ShieldCheck size={14} className="text-white/60 shrink-0" />
                    <span>GUARANTEED WHITE-GLOVE SHIPPED IN SEALED MONOLITH ATELIER CRATES.</span>
                  </div>

                  <button
                    onClick={onCheckoutClick}
                    className="cta-button hover-magnetic w-full py-4 bg-white text-black hover:bg-transparent hover:text-white font-sans font-bold tracking-widest text-xs uppercase rounded-full flex items-center justify-center gap-3 shadow-xl transition-all"
                  >
                    PROCEED TO RESERVATION <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
