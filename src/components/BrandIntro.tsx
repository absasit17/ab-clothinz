/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

interface BrandIntroProps {
  onComplete: (enableAudio: boolean) => void;
  onEnterReady?: () => void;
  key?: string;
}

export default function BrandIntro({ onComplete, onEnterReady }: BrandIntroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showEnterOptions, setShowEnterOptions] = useState(false);

  const slides = [
    {
      subtitle: "THE PROLOGUE",
      heading: ["WE", "DON'T", "FOLLOW", "TRENDS."],
      tagline: "We design for immortal gravity, capturing architectural lines in pure fabric."
    },
    {
      subtitle: "THE ARCHITECTURE",
      heading: ["WE", "SCULPT", "MATERIAL", "GRAVITY."],
      tagline: "Uncompromising standards of form, where structural luxury becomes a second skin."
    },
    {
      subtitle: "THE EXCLUSIVE GALLERY",
      heading: ["AB", "CLOTHINZ."],
      tagline: "Welcome to a digital exhibition of silent luxury. Feel the atmosphere."
    }
  ];

  useEffect(() => {
    // Progress slides slowly
    const timer1 = setTimeout(() => {
      setCurrentSlide(1);
    }, 4000);

    const timer2 = setTimeout(() => {
      setCurrentSlide(2);
      setShowEnterOptions(true);
      if (onEnterReady) onEnterReady();
    }, 8000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const wordVariants = {
    initial: { y: 40, opacity: 0 },
    animate: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div className="fixed inset-0 bg-neutral-950 z-[99990] flex flex-col items-center justify-between overflow-hidden py-16 px-6 select-none">
      
      {/* Cinematic Spotlight sweeping the background */}
      <div className="spotlight-ray opacity-60" />

      {/* Ambient Moving Fog */}
      <div className="ambient-fog w-[60vw] h-[60vw] bg-gold-400/5 -top-[10%] -left-[10%] animation-delay-1000" />
      <div className="ambient-fog w-[50vw] h-[50vw] bg-zinc-400/5 bottom-0 right-0 animation-delay-3000" />

      {/* Top Brand Tagline */}
      <div className="w-full max-w-7xl mx-auto flex justify-between items-center z-10 text-zinc-600">
        <span className="text-[9px] font-mono tracking-[0.4em]">AB ATELIER ⎯ COLLECTION SHOWCASE</span>
        <span className="text-[9px] font-mono tracking-[0.4em] hidden sm:block">MILAN // TOKYO</span>
      </div>

      {/* Main Slogan Container */}
      <div className="w-full max-w-4xl mx-auto text-center flex-1 flex flex-col justify-center items-center relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            {/* Slide Index/Subtitle */}
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 0.6, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="text-[10px] md:text-xs font-mono tracking-[0.5em] text-gold-400 uppercase mb-8"
            >
              0{currentSlide + 1} // {slides[currentSlide].subtitle}
            </motion.span>

            {/* Editorial Heading (Rendered Word by Word) */}
            <motion.h2 
              variants={containerVariants}
              initial="initial"
              animate="animate"
              className="text-4xl sm:text-6xl md:text-8xl font-serif font-black tracking-widest text-white leading-tight max-w-3xl flex flex-wrap justify-center gap-x-6 gap-y-2 mb-8"
            >
              {slides[currentSlide].heading.map((word, idx) => (
                <span key={idx} className="overflow-hidden inline-block py-2">
                  <motion.span 
                    variants={wordVariants}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </motion.h2>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.75, y: 0 }}
              transition={{ delay: 0.8, duration: 1.2 }}
              className="text-xs sm:text-sm text-zinc-400 font-sans tracking-wide leading-relaxed font-light max-w-md text-center mt-4"
            >
              {slides[currentSlide].tagline}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Entrance Buttons & Skip Options */}
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center gap-6 z-10 relative">
        <AnimatePresence>
          {showEnterOptions ? (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center"
            >
              {/* Premium Sound Entrance */}
              <button
                onClick={() => onComplete(true)}
                className="w-full sm:w-auto hover-magnetic btn-magnetic bg-white hover:bg-neutral-100 text-black font-semibold text-xs tracking-[0.3em] py-4.5 px-8 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center gap-3.5 border border-white"
              >
                <Volume2 size={15} className="animate-bounce" />
                ENTER THE EXHIBITION
              </button>

              {/* Silent Entrance */}
              <button
                onClick={() => onComplete(false)}
                className="w-full sm:w-auto hover-magnetic btn-magnetic bg-transparent border border-white/20 hover:border-white text-white hover:bg-white/5 font-medium text-xs tracking-[0.3em] py-4.5 px-8 rounded-full transition-all duration-300 flex items-center justify-center gap-3.5"
              >
                <VolumeX size={15} />
                ENTER SILENTLY
              </button>
            </motion.div>
          ) : (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              whileHover={{ opacity: 0.9 }}
              onClick={() => onComplete(false)}
              className="text-[10px] font-mono tracking-[0.3em] text-zinc-400 hover:text-white transition-colors py-2 px-4 border border-zinc-800 hover:border-zinc-400 rounded-full"
            >
              SKIP PREVIEW
            </motion.button>
          )}
        </AnimatePresence>

        {/* Ambient Audio Hinweis */}
        <span className="text-[8px] font-mono tracking-widest text-zinc-600 block mt-2 text-center">
          RECOMMENDED MODE: HEADPHONES // STEREO DELAY ON
        </span>
      </div>
    </div>
  );
}
