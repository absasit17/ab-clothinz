/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ArrowDown, Sun, Moon, ArrowRight } from 'lucide-react';
import { COLLECTIONS } from '../data/fashionData';

interface CinematicHeroProps {
  onExploreClick: () => void;
}

// Slide transition variants for the model pictures
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
    scale: 1.05,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1.02,
    transition: {
      x: { type: 'spring', stiffness: 220, damping: 28 },
      opacity: { duration: 0.9 },
      scale: { duration: 1.4, ease: [0.16, 1, 0.3, 1] }
    }
  },
  exit: (direction: number) => ({
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0,
    scale: 0.96,
    transition: {
      x: { type: 'spring', stiffness: 220, damping: 28 },
      opacity: { duration: 0.7 }
    }
  })
};

// Character-by-character typewriter/writing staggered animations
const seasonContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.02,
    }
  }
};

const seasonItem = {
  hidden: { opacity: 0, x: -4 },
  visible: { 
    opacity: 0.9, 
    x: 0,
    transition: { duration: 0.3, ease: 'easeOut' }
  }
};

const titleContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.15
    }
  }
};

const titleItem = {
  hidden: { opacity: 0, y: 15, scale: 0.92 },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: { 
      type: "spring",
      damping: 14,
      stiffness: 140
    } 
  }
};

const taglineContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.65
    }
  }
};

const taglineItem = {
  hidden: { opacity: 0, y: 10 },
  visible: { 
    opacity: 0.85, 
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function CinematicHero({ onExploreClick }: CinematicHeroProps) {
  const [activeCollectionIndex, setActiveCollectionIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward (right to left), -1 = backward (left to right)
  const [lightMode, setLightMode] = useState<'dark' | 'golden'>('dark');
  const collection = COLLECTIONS[activeCollectionIndex];

  // Scroll Parallax calculations
  const { scrollY } = useScroll();
  const modelY = useTransform(scrollY, [0, 800], [0, 150]);
  const modelScale = useTransform(scrollY, [0, 800], [1.02, 1.15]);
  const overlayOpacity = useTransform(scrollY, [0, 800], [0.15, 0.65]);

  // Cycle collections like a runway show
  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setActiveCollectionIndex((prev) => (prev + 1) % COLLECTIONS.length);
    }, 9000); // 9 seconds per runway show
    return () => clearInterval(interval);
  }, []);

  const selectCollection = (idx: number) => {
    setDirection(idx > activeCollectionIndex ? 1 : -1);
    setActiveCollectionIndex(idx);
  };

  // Convert text strings to arrays to allow staggered writing animations
  const seasonLetters = Array.from(collection.season);
  const nameLetters = Array.from(collection.name);
  const taglineWords = collection.tagline.split(' ');

  return (
    <section className="relative h-screen w-full overflow-hidden bg-neutral-950 flex flex-col justify-end select-none">
      
      {/* Background Model Canvas with spring slide and drag gestures */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="popLayout" custom={direction} initial={false}>
          <motion.div
            key={collection.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            style={{
              y: modelY,
            }}
            className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing touch-pan-y"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.3}
            onDragEnd={(e, info) => {
              const swipeThreshold = 50;
              if (info.offset.x < -swipeThreshold) {
                // Swiped Left -> Next Runway Show
                setDirection(1);
                setActiveCollectionIndex((prev) => (prev + 1) % COLLECTIONS.length);
              } else if (info.offset.x > swipeThreshold) {
                // Swiped Right -> Previous Runway Show
                setDirection(-1);
                setActiveCollectionIndex((prev) => (prev - 1 + COLLECTIONS.length) % COLLECTIONS.length);
              }
            }}
          >
            {/* The model photo */}
            <div
              className="w-full h-full bg-cover bg-center transition-all duration-[2.2s] pointer-events-none"
              style={{
                backgroundImage: `url(${collection.modelImage})`,
                filter: lightMode === 'golden'
                  ? 'sepia(0.22) contrast(1.1) brightness(0.95) saturate(1.15)'
                  : 'contrast(1.1) brightness(0.7) grayscale(0.2)'
              }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dynamic Lighting Overlay */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 z-10 pointer-events-none transition-colors duration-1000 bg-neutral-950/20"
      />

      {/* Spotlight and Radial Lighting */}
      <div className={`absolute inset-0 z-15 pointer-events-none transition-all duration-1000 ${
        lightMode === 'golden'
          ? 'bg-gradient-to-t from-black/90 via-gold-600/10 to-transparent'
          : 'bg-gradient-to-t from-black/90 via-zinc-950/15 to-transparent'
      }`} />

      {/* Subtle Studio ambient spot */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 studio-spotlight z-15 pointer-events-none" />

      {/* Floating particles - slow moving */}
      <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: Math.random() * 0.15 + 0.05,
              scale: Math.random() * 2 + 1,
            }}
            animate={{
              y: [null, Math.random() * -100 - 50],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: Math.random() * 8 + 6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 4,
            }}
            className={`absolute w-1.5 h-1.5 rounded-full ${lightMode === 'golden' ? 'bg-gold-300' : 'bg-zinc-400'}`}
          />
        ))}
      </div>

      {/* Interactive Light Controller */}
      <div className="absolute top-28 right-6 md:right-12 z-30 flex flex-col items-center gap-3 glass-card rounded-full p-2.5">
        <span className="text-[7px] font-mono tracking-widest text-zinc-500 vertical-text origin-center select-none uppercase">
          LIGHTING
        </span>
        <button
          onClick={() => setLightMode('dark')}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            lightMode === 'dark'
              ? 'bg-white text-black font-semibold'
              : 'text-zinc-500 hover:text-white'
          }`}
          aria-label="Studio Dark Light"
        >
          <Moon size={13} />
        </button>
        <button
          onClick={() => setLightMode('golden')}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            lightMode === 'golden'
              ? 'bg-white text-black font-semibold shadow-lg shadow-white/10'
              : 'text-zinc-500 hover:text-white'
          }`}
          aria-label="Golden Aura Light"
        >
          <Sun size={13} />
        </button>
      </div>

      {/* Active Runway Model Telemetry / UI labels */}
      <div className="absolute left-6 md:left-12 top-28 z-30 hidden md:flex flex-col gap-1 select-none font-mono">
        <span className="text-[8px] tracking-[0.4em] text-gold-400">MODEL LIVE FEED</span>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <AnimatePresence mode="wait">
            <motion.span
              key={collection.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-[9px] text-zinc-400 font-medium tracking-widest"
            >
              RUNWAY {activeCollectionIndex + 1}: {collection.modelName}
            </motion.span>
          </AnimatePresence>
        </div>
        <span className="text-[8px] tracking-widest text-zinc-600 mt-0.5">RES: 8K CAMERA ⎯ ISO 200</span>
      </div>

      {/* Hero Content */}
      <div className="relative z-25 max-w-7xl mx-auto w-full px-6 md:px-12 pb-16 md:pb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
        
        {/* Left Side: Large Editorial Typography */}
        <div className="flex flex-col max-w-3xl">
          {/* Season Tag with Staggered Character Write Animation */}
          <div className="mb-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={collection.id}
                variants={seasonContainer}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="flex flex-wrap text-[10px] md:text-xs font-mono tracking-[0.45em] text-gold-300 uppercase select-none"
              >
                {seasonLetters.map((char, index) => (
                  <motion.span key={index} variants={seasonItem}>
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Collection Title with Luxury Typewriter staggered scale/fade reveals */}
          <div className="relative mb-6 py-1">
            <AnimatePresence mode="wait">
              <motion.h1
                key={collection.id}
                variants={titleContainer}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="text-4xl md:text-7xl lg:text-8xl font-serif tracking-[0.08em] text-white font-black leading-tight flex flex-wrap"
              >
                {nameLetters.map((char, index) => (
                  <motion.span key={index} variants={titleItem} className="inline-block">
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </motion.h1>
            </AnimatePresence>
          </div>

          {/* Slogan with cascading Word Reveal animation */}
          <div className="max-w-lg mb-10 min-h-[48px] md:min-h-[64px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={collection.id}
                variants={taglineContainer}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="text-sm md:text-base text-zinc-300 font-sans tracking-wide leading-relaxed font-light flex flex-wrap gap-x-1"
              >
                {taglineWords.map((word, index) => (
                  <motion.span key={index} variants={taglineItem} className="inline-block">
                    {word}
                  </motion.span>
                ))}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-6">
            <button
              onClick={onExploreClick}
              className="cta-button hover-magnetic btn-magnetic group bg-transparent text-white font-sans font-semibold tracking-widest text-xs py-4 px-10 rounded-full transition-all duration-300 flex items-center gap-3 shadow-xl"
            >
              EXPLORE COUTURE
              <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
            </button>
            <button
              onClick={() => {
                const doc = document.getElementById('pedestal');
                if (doc) doc.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover-magnetic group bg-transparent border border-white/20 hover:border-white text-zinc-300 hover:text-white font-sans font-medium tracking-widest text-xs py-4 px-8 rounded-full transition-all flex items-center gap-2"
            >
              360° ATELIER
            </button>
          </div>
        </div>

        {/* Right Side: Quick Runway navigation indicators */}
        <div className="flex md:flex-col items-center gap-4 select-none">
          {COLLECTIONS.map((c, idx) => (
            <button
              key={c.id}
              onClick={() => selectCollection(idx)}
              className="group flex items-center gap-3 text-left focus:outline-none"
            >
              {/* Dot and Line */}
              <div className="flex flex-col items-center justify-center">
                <div className={`h-[2px] transition-all duration-700 ${
                  idx === activeCollectionIndex ? 'w-10 bg-gold-400' : 'w-4 bg-zinc-800 group-hover:bg-zinc-600'
                }`} />
              </div>
              <span className={`hidden md:inline-block text-[8px] font-mono tracking-widest transition-all ${
                idx === activeCollectionIndex ? 'text-white' : 'text-zinc-600 group-hover:text-zinc-400'
              }`}>
                RUNWAY 0{idx + 1}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Down Scroll Anchor */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-25 flex flex-col items-center gap-2 select-none cursor-pointer"
           onClick={onExploreClick}>
        <span className="text-[8px] font-mono tracking-[0.4em] text-zinc-500 pl-[0.4em]">SCROLL DOWN</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <ArrowDown size={12} className="text-gold-400" />
        </motion.div>
      </div>

      {/* Bottom atmospheric edge fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-neutral-950 to-transparent pointer-events-none z-10" />
    </section>
  );
}
