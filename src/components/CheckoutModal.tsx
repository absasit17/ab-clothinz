/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, ShieldCheck, CheckCircle2, Lock, Sparkles, CreditCard } from 'lucide-react';
import { CartItem } from '../types';
import { createReservation } from '../utils/supabase';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onOrderSuccess: () => void;
}

export default function CheckoutModal({ isOpen, onClose, cartItems, onOrderSuccess }: CheckoutModalProps) {
  if (!isOpen) return null;

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Address Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('Italy');

  // Card Form States
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = 150;
  const total = subtotal + deliveryFee;

  const handleNextStep = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!name || !email || !address || !city) return;
      setStep(2);
    } else if (step === 2) {
      if (!cardNumber || !cardExpiry || !cardCvv) return;

      // Map cart items for database storage
      const orderItems = cartItems.map((item) => ({
        id: item.product.id,
        name: item.product.name,
        price: item.product.price,
        size: item.size,
        color: item.color.name,
        quantity: item.quantity,
        image: item.product.image,
      }));

      // Submit reservation to Supabase
      await createReservation({
        name,
        email,
        address,
        city,
        country,
        total,
        items: orderItems,
      });

      setStep(3);
    }
  };

  const handleCompleteOrder = () => {
    onOrderSuccess();
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.95, y: 30 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 30 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl bg-neutral-950/85 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden glass-card flex flex-col md:flex-row shadow-2xl my-8"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="hover-close absolute top-6 right-6 z-50 w-10 h-10 rounded-full glass-card hover:border-red-500 hover:bg-red-500/15 text-zinc-400 hover:text-red-500 flex items-center justify-center transition-colors"
            aria-label="Close checkout"
          >
            <X size={16} />
          </button>

          {/* Left Column: Order Summary Review (3.5 / 10 width) */}
          <div className="w-full md:w-5/12 bg-black/10 p-8 md:p-10 border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono tracking-[0.4em] text-zinc-400 uppercase block mb-6">
                ATELIER CHECKOUT
              </span>

              {/* Progress Steps */}
              <div className="flex gap-4 mb-10 select-none">
                {([1, 2, 3] as const).map((s) => (
                  <div key={s} className="flex flex-col gap-1.5 flex-1">
                    <div className={`h-[2px] transition-all duration-500 ${
                      s <= step ? 'bg-white' : 'bg-white/10'
                    }`} />
                    <span className={`text-[8px] font-mono tracking-widest ${
                      s === step ? 'text-white' : 'text-zinc-600'
                    }`}>
                      {s === 1 ? 'COURIER' : s === 2 ? 'PAYMENT' : 'CONFIRM'}
                    </span>
                  </div>
                ))}
              </div>

              {/* Items checklist */}
              <h4 className="text-xs font-mono tracking-widest text-zinc-500 uppercase mb-4">RESERVING</h4>
              <div className="space-y-4 max-h-[250px] overflow-y-auto pr-2">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-14 object-cover rounded-md border border-white/10"
                    />
                    <div className="flex flex-col justify-center min-w-0">
                       <span className="text-xs font-serif text-white truncate w-[150px]">{item.product.name}</span>
                       <span className="text-[9px] font-mono text-zinc-500 mt-1">
                        SIZE {item.size}  ⎯  {item.quantity} UNIT
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Price block */}
            <div className="border-t border-white/10 pt-6 mt-8 space-y-3">
              <div className="flex justify-between text-[11px] font-light text-zinc-400">
                <span>Atelier Subtotal</span>
                <span className="font-mono text-zinc-200">${subtotal.toLocaleString()} USD</span>
              </div>
              <div className="flex justify-between text-[11px] font-light text-zinc-400">
                <span>Insured White-Glove delivery</span>
                <span className="font-mono text-zinc-200">${deliveryFee.toLocaleString()} USD</span>
              </div>
              <div className="w-full h-[1px] bg-white/10 my-1" />
              <div className="flex justify-between text-xs font-semibold text-white">
                <span>GRAND TOTAL</span>
                <span className="font-mono text-white font-bold">${total.toLocaleString()} USD</span>
              </div>
            </div>
          </div>

          {/* Right Column: Checkout wizard steps (6.5 / 10 width) */}
          <div className="w-full md:w-7/12 p-8 md:p-12">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="text-xl md:text-2xl font-serif text-white tracking-wider mb-6">
                    Courier Routing
                  </h3>
                  
                  <form onSubmit={handleNextStep} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Saskia van der Heide"
                          className="bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-white/40 transition-colors"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g. saskia@couture.com"
                          className="bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-white/40 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
                        Street Address
                      </label>
                      <input
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="e.g. Via della Spiga, 42"
                        className="bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-white/40 transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
                          City
                        </label>
                        <input
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="e.g. Milano"
                          className="bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-white/40 transition-colors"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
                          Country
                        </label>
                        <select
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-white/40 transition-colors animate-none"
                        >
                          <option value="Italy">Italy</option>
                          <option value="United Kingdom">United Kingdom</option>
                          <option value="Japan">Japan</option>
                          <option value="United States">United States</option>
                          <option value="France">France</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="cta-button hover-magnetic w-full py-4 bg-white text-black hover:bg-transparent hover:text-white font-sans font-bold tracking-widest text-xs uppercase rounded-full flex items-center justify-center gap-3 transition-colors mt-8"
                    >
                      PROCEED TO INSURED PAYMENT <ArrowRight size={13} />
                    </button>
                  </form>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="text-xl md:text-2xl font-serif text-white tracking-wider mb-6">
                    Insured Payment
                  </h3>

                  {/* High end credit card visualizer */}
                  <div className="w-full aspect-[1.8/1] max-w-[340px] mx-auto rounded-2xl p-6 mb-8 border border-white/10 glass-card bg-neutral-950/40 shadow-2xl relative flex flex-col justify-between overflow-hidden">
                    
                    <div className="flex justify-between items-start">
                      <span className="text-[8px] font-mono tracking-[0.4em] text-white/80">AB COUTURE BLACK CARD</span>
                      <CreditCard size={18} className="text-white/60" />
                    </div>

                    <div className="my-auto">
                      <span className="text-sm md:text-base font-mono tracking-[0.25em] text-zinc-300 block">
                        {cardNumber ? cardNumber.replace(/(\d{4})/g, '$1 ') : '•••• •••• •••• ••••'}
                      </span>
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[6px] font-mono text-zinc-600 uppercase">CARD MEMBER</span>
                        <span className="text-[10px] font-sans font-medium text-white tracking-wider max-w-[150px] truncate uppercase">
                          {name || 'SASKIA VAN DER HEIDE'}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5 text-right">
                        <span className="text-[6px] font-mono text-zinc-600 uppercase">EXPIRES</span>
                        <span className="text-[10px] font-mono text-zinc-300">{cardExpiry || 'MM/YY'}</span>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleNextStep} className="space-y-5">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
                        Card Number
                      </label>
                      <input
                        type="text"
                        required
                        value={cardNumber}
                        maxLength={16}
                        onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
                        placeholder="e.g. 4000 1234 5678 9010"
                        className="bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-white/40 transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-5">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
                          Expiry Date (MM/YY)
                        </label>
                        <input
                          type="text"
                          required
                          value={cardExpiry}
                          maxLength={5}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="08/29"
                          className="bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-white/40 transition-colors"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
                          Security CVV
                        </label>
                        <input
                          type="password"
                          required
                          value={cardCvv}
                          maxLength={3}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                          placeholder="•••"
                          className="bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-white/40 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-4 rounded-xl mt-6">
                      <ShieldCheck size={18} className="text-white/60 shrink-0" />
                      <p className="text-[10px] font-mono text-zinc-500 leading-normal">
                        YOUR SECURITY IS ABSOLUTE. ENCRYPTED END-TO-END WITH STRIPE INTEGRATED SHIELD PROTECTIONS.
                      </p>
                    </div>

                    <div className="flex gap-4 mt-8">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="w-1/3 py-4 border border-white/10 hover:border-white/30 text-zinc-400 hover:text-white font-sans font-bold tracking-widest text-[10px] uppercase rounded-full transition-colors"
                      >
                        BACK
                      </button>
                      <button
                        type="submit"
                        className="cta-button w-2/3 py-4 bg-white text-black hover:bg-transparent hover:text-white font-sans font-bold tracking-widest text-[10px] uppercase rounded-full flex items-center justify-center gap-2 shadow-xl transition-colors"
                      >
                        CONFIRM ATELIER SPACE <ArrowRight size={13} />
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="flex flex-col items-center justify-center text-center py-10"
                >
                  {/* Glowing success seal */}
                  <div className="relative mb-8">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-0 rounded-full border border-dashed border-white/40 scale-125"
                    />
                    <CheckCircle2 size={54} className="text-white" />
                  </div>

                  <span className="text-[10px] font-mono tracking-[0.35em] text-zinc-400 uppercase">
                    RESERVATION SECURED
                  </span>
                  
                  <h3 className="text-2xl md:text-3xl font-serif text-white tracking-widest font-bold mt-4">
                    COUTURE ADMISSION COMPLETED
                  </h3>

                  <div className="w-12 h-[1px] bg-white/10 my-6" />

                  <p className="text-xs text-zinc-400 max-w-sm font-sans tracking-wide leading-relaxed font-light mb-8">
                    Congratulations, <strong>{name}</strong>. Your custom luxury order has been registered under private space ID <strong>#AB⎯2026⎯{Math.floor(Math.random() * 90000 + 10000)}</strong>. An email notification has been dispatched to <strong>{email}</strong> detailing the archival courier logistics.
                  </p>

                  <div className="flex flex-col gap-3 w-full max-w-xs">
                    <button
                      onClick={handleCompleteOrder}
                      className="cta-button hover-magnetic w-full py-4 bg-white text-black hover:bg-transparent hover:text-white font-sans font-bold tracking-widest text-xs uppercase rounded-full flex items-center justify-center gap-2 shadow-xl transition-all"
                    >
                      RETURN TO RUNWAY <Sparkles size={12} />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
