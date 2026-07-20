/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Instagram, Youtube, Globe, Heart } from 'lucide-react';
import { addSubscriber } from '../utils/supabase';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    const targetEmail = email;
    setEmail('');
    
    // Save to Supabase
    await addSubscriber(targetEmail);
    
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="relative bg-neutral-950 border-t border-neutral-900 pt-24 pb-12 overflow-hidden select-none">
      
      {/* Background radial soft light */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/2 pedestal-glow pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 pb-16 border-b border-neutral-900">
          
          {/* Brand Col (4/12 Cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex flex-col items-start select-none">
                <span className="text-2.5xl md:text-3.5xl font-serif font-medium tracking-[-0.05em] text-white leading-none">
                  AB
                </span>
                <span className="text-[8px] md:text-[9px] font-serif tracking-[0.35em] text-zinc-400 mt-1.5 uppercase pl-[0.35em] leading-none">
                  CLOTHINZ
                </span>
              </div>
              <p className="text-xs text-zinc-500 font-sans tracking-wide leading-relaxed font-light mt-6 max-w-sm">
                Sculptured weight, fluid gravity, and architectural craftsmanship. An award-winning digital luxury fashion house.
              </p>
            </div>

            {/* Glowing Social links */}
            <div className="flex gap-4 mt-8">
              <a
                href="#instagram"
                className="hover-magnetic w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/40 text-zinc-400 hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Instagram handle"
              >
                <Instagram size={14} />
              </a>
              <a
                href="#youtube"
                className="hover-magnetic w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/40 text-zinc-400 hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Youtube channel"
              >
                <Youtube size={14} />
              </a>
              <a
                href="#global"
                className="hover-magnetic w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/40 text-zinc-400 hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Atelier locations"
              >
                <Globe size={14} />
              </a>
            </div>
          </div>

          {/* Sitemaps Cols (4/12 Cols) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div className="flex flex-col gap-4">
              <h4 className="text-[10px] font-mono tracking-[0.3em] text-zinc-500 uppercase">COLLECTIONS</h4>
              <ul className="space-y-2.5 text-xs text-zinc-400 font-light font-sans tracking-wide">
                <li><a href="#hero" className="hover:text-white hover:underline transition-colors">The Runway</a></li>
                <li><a href="#collections" className="hover:text-white hover:underline transition-colors">Éternel Monolith</a></li>
                <li><a href="#collections" className="hover:text-white hover:underline transition-colors">L'Aura Lumineuse</a></li>
                <li><a href="#collections" className="hover:text-white hover:underline transition-colors">Vanguard Shadow</a></li>
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-[10px] font-mono tracking-[0.3em] text-zinc-500 uppercase">HOUSE</h4>
              <ul className="space-y-2.5 text-xs text-zinc-400 font-light font-sans tracking-wide">
                <li><a href="#story" className="hover:text-white hover:underline transition-colors">Atelier Heritage</a></li>
                <li><a href="#pedestal" className="hover:text-white hover:underline transition-colors">360° Studio</a></li>
                <li><a href="#journal" className="hover:text-white hover:underline transition-colors">Couture Journal</a></li>
                <li><a href="#care" className="hover:text-white hover:underline transition-colors">Couture Care</a></li>
              </ul>
            </div>
          </div>

          {/* Newsletter Col (4/12 Cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <h4 className="text-[10px] font-mono tracking-[0.3em] text-zinc-500 uppercase mb-4">NEWSLETTER SUBSCRIPTION</h4>
              <p className="text-xs text-zinc-500 font-sans tracking-wide leading-relaxed font-light mb-6">
                Receive private digital admissions, seasonal catalog releases, and invitations to showroom exhibitions.
              </p>

              {/* Form */}
              <form onSubmit={handleSubscribe} className="relative flex items-center">
                <input
                  type="email"
                  required
                  placeholder="ENTER EMAIL FOR ADMISSION"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/30 border border-white/10 rounded-full px-5 py-3.5 text-[10px] font-mono text-white focus:outline-none focus:border-white/40 transition-colors placeholder:text-zinc-600 animate-none"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 w-10 h-10 bg-white hover:bg-zinc-200 text-black hover:scale-105 rounded-full flex items-center justify-center transition-all shadow-lg"
                  aria-label="Subscribe"
                >
                  <ArrowRight size={14} />
                </button>
              </form>

              <AnimatePresence>
                {subscribed && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[9px] font-mono text-zinc-400 mt-3 uppercase tracking-widest pl-2"
                  >
                    ⎯  SUBSCRIPTION DISPATCHED SECURELY.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

        {/* Bottom copyright details */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-12 text-[9px] font-mono text-zinc-600 tracking-widest">
          <div className="flex items-center gap-2">
            <span>© 2026 AB CLOTHINZ COUTURE.</span>
            <span className="hidden sm:inline">⎯</span>
            <span>ALL SILHOUETTES SECURED.</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#privacy" className="hover:text-zinc-400 transition-colors">PRIVACY CODE</a>
            <span>⎯</span>
            <a href="#terms" className="hover:text-zinc-400 transition-colors">TERMS OF DISPATCH</a>
          </div>
          <div className="flex items-center gap-1.5 text-zinc-700">
            <span>Crafted with</span> <Heart size={8} className="fill-white/35 text-white/35" /> <span>Couture standards</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
