/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight } from 'lucide-react';
import { useState } from 'react';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

const MENU_ITEMS = [
  {
    id: 'hero',
    title: 'THE RUNWAY',
    subtitle: 'Active Collections',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800',
    subcategories: ['Éternel Monolith', "L'Aura Lumineuse", 'Vanguard Shadow']
  },
  {
    id: 'collections',
    title: 'THE ARCHIVE',
    subtitle: 'Browse All Pieces',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800',
    subcategories: ['Heavy Wool Coats', 'Draped Silk Dresses', 'Structured Blazers', 'Modular Outerwear']
  },
  {
    id: 'pedestal',
    title: '360° SHOWCASE',
    subtitle: 'Virtual Atelier',
    image: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&q=80&w=800',
    subcategories: ['Vanguard Leather Trench', 'Active Rotate Controls', 'Detailed Fabric Close-up']
  },
  {
    id: 'story',
    title: 'BRAND STORY',
    subtitle: 'Philosophical Heritage',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
    subcategories: ['Milan Atelier', 'Savile Row Tailoring', 'Future Sustainable Tech']
  }
];

export default function MegaMenu({ isOpen, onClose, onNavigate }: MegaMenuProps) {
  const [activeBg, setActiveBg] = useState<string>(MENU_ITEMS[0].image);

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] bg-black/95 overflow-hidden flex flex-col md:flex-row"
        >
          {/* Left Dynamic Image Panel - Desktop only */}
          <div className="hidden md:block md:w-1/2 h-full relative overflow-hidden bg-neutral-900 border-r border-neutral-800">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={activeBg}
                initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                animate={{ opacity: 0.45, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${activeBg})` }}
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neutral-950/20 to-neutral-950" />

            {/* Editorial Label */}
            <div className="absolute bottom-16 left-16 z-10 flex flex-col gap-3 select-none">
              <div className="flex flex-col items-start select-none">
                <span className="text-xl font-serif font-medium tracking-[-0.05em] text-gold-400 leading-none">
                  AB
                </span>
                <span className="text-[7px] font-serif tracking-[0.3em] text-gold-400/80 mt-1 uppercase pl-[0.3em] leading-none">
                  CLOTHINZ
                </span>
              </div>
              <h2 className="text-3xl font-serif tracking-widest text-white font-medium">EDITORIAL ARCHIVE</h2>
              <p className="text-xs text-zinc-400 max-w-xs font-sans tracking-wide">
                Exploring the delicate intersections of material gravity and modern architectural design.
              </p>
            </div>
          </div>

          {/* Right Navigation Controls */}
          <div className="w-full md:w-1/2 h-full flex flex-col justify-between p-8 md:p-16 relative bg-neutral-950/90 backdrop-blur-md">
            {/* Header / Close button */}
            <div className="flex items-center justify-between w-full border-b border-zinc-900 pb-6">
              <span className="text-[10px] font-mono tracking-[0.4em] text-zinc-500">NAVIGATION MENU</span>
              <button
                onClick={onClose}
                className="hover-close w-10 h-10 rounded-full flex items-center justify-center border border-zinc-800 hover:border-red-500 hover:bg-red-500/10 text-zinc-400 hover:text-red-500 transition-colors"
                aria-label="Close menu"
              >
                <X size={16} />
              </button>
            </div>

            {/* Menu Links */}
            <div className="flex flex-col gap-8 md:gap-10 my-auto">
              {MENU_ITEMS.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 + 0.1, duration: 0.5 }}
                  onMouseEnter={() => setActiveBg(item.image)}
                  className="group relative flex flex-col md:flex-row md:items-center justify-between border-b border-neutral-900/40 pb-4 md:pb-6"
                >
                  <button
                    onClick={() => handleLinkClick(item.id)}
                    className="hover-magnetic text-left text-3xl md:text-5xl font-serif text-zinc-300 group-hover:text-white tracking-widest transition-colors flex items-center gap-4"
                  >
                    <span className="text-xs font-mono text-gold-400 group-hover:translate-x-1 transition-transform inline-block">
                      0{index + 1}
                    </span>
                    <span className="relative">
                      {item.title}
                      <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gold-400 group-hover:w-full transition-all duration-500" />
                    </span>
                  </button>

                  {/* Subcategories (Desktop only) */}
                  <div className="hidden lg:flex flex-col text-right">
                    <span className="text-[10px] font-mono tracking-widest text-gold-400 mb-1">
                      {item.subtitle}
                    </span>
                    <span className="text-xs text-zinc-500 group-hover:text-zinc-300 transition-colors max-w-xs font-light">
                      {item.subcategories.join('  ⎯  ')}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer of Menu */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-zinc-900 pt-6">
              <div className="flex gap-8 text-xs font-mono text-zinc-500">
                <a href="#instagram" className="hover:text-gold-300 transition-colors">INSTAGRAM</a>
                <a href="#showcase" className="hover:text-gold-300 transition-colors">SHOWCASE</a>
                <a href="#journal" className="hover:text-gold-300 transition-colors">JOURNAL</a>
              </div>
              <button
                onClick={() => handleLinkClick('collections')}
                className="text-xs font-sans tracking-[0.2em] text-white hover:text-gold-400 flex items-center gap-2 group transition-colors"
              >
                BROWSE ALL PIECES <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
