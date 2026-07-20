/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoaderProps {
  onComplete: () => void;
  key?: string;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Stage 0: Letters emerge
    const t1 = setTimeout(() => setStage(1), 1200);
    // Stage 1: Golden shimmer and full text
    const t2 = setTimeout(() => setStage(2), 2600);
    // Stage 2: Fade out loader
    const t3 = setTimeout(() => {
      onComplete();
    }, 4000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-neutral-950 z-[99999] flex flex-col items-center justify-center overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-radial from-neutral-900/40 via-neutral-950 to-black pointer-events-none" />

      {/* Luxury Golden Shimmer Lines */}
      <motion.div
        initial={{ opacity: 0, scaleY: 0 }}
        animate={{ opacity: [0, 0.15, 0], scaleY: [0.2, 1, 0.2] }}
        transition={{ duration: 3.5, ease: 'easeInOut' }}
        className="absolute left-1/2 w-[1px] h-3/4 bg-gradient-to-b from-transparent via-gold-400 to-transparent -translate-x-1/2"
      />

      <div className="relative flex flex-col items-center select-none">
        {/* Letters container */}
        <AnimatePresence mode="wait">
          {stage === 0 && (
            <motion.div
              key="stage0"
              initial={{ opacity: 0, letterSpacing: '1.5em', scale: 0.85 }}
              animate={{ opacity: 1, letterSpacing: '0.4em', scale: 1 }}
              exit={{ opacity: 0, letterSpacing: '0.1em', scale: 1.1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-6xl md:text-8xl font-serif text-white tracking-widest leading-none font-bold text-center"
            >
              A B
            </motion.div>
          )}

          {stage >= 1 && (
            <motion.div
              key="stage1"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
              className="flex flex-col items-center text-center"
            >
              {/* Golden shimmering "AB" */}
              <motion.h1
                animate={{
                  textShadow: [
                    '0 0 10px rgba(201,169,106,0.1)',
                    '0 0 30px rgba(201,169,106,0.4)',
                    '0 0 10px rgba(201,109,106,0.1)'
                  ]
                }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="text-7xl md:text-9xl font-serif text-transparent bg-clip-text bg-gradient-to-b from-gold-100 via-gold-300 to-gold-500 font-medium tracking-[-0.05em] leading-none"
              >
                AB
              </motion.h1>

              {/* Sub-label reveal */}
              <motion.div
                initial={{ opacity: 0, y: 15, letterSpacing: '0.25em' }}
                animate={{ opacity: 0.85, y: 0, letterSpacing: '0.45em' }}
                transition={{ delay: 0.3, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-[10px] md:text-sm font-serif text-gold-200 mt-6 uppercase pl-[0.45em]"
              >
                CLOTHINZ
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cinematic Progress Indicator */}
        <div className="absolute -bottom-24 w-32 md:w-48 h-[1px] bg-neutral-800 overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 3.5, ease: 'easeInOut' }}
            className="w-full h-full bg-gradient-to-r from-transparent via-gold-400 to-transparent"
          />
        </div>

        {/* Ambient Tech Spec details on the margins to look like standard credits */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.35 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="absolute -bottom-32 text-[8px] font-mono tracking-widest text-zinc-500 flex items-center gap-4 whitespace-nowrap"
        >
          <span>EST. 2026</span>
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
          <span>MILAN ⎯ LONDON ⎯ TOKYO</span>
        </motion.div>
      </div>

      {/* Ambient luxury particle dust */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              opacity: 0,
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight + 100,
              scale: Math.random() * 1.5 + 0.5,
            }}
            animate={{
              opacity: [0, 0.4, 0],
              y: [null, Math.random() * -150 - 50],
            }}
            transition={{
              duration: Math.random() * 3 + 3,
              repeat: Infinity,
              ease: 'linear',
              delay: Math.random() * 2,
            }}
            className="absolute w-1 h-1 rounded-full bg-gold-300"
          />
        ))}
      </div>
    </div>
  );
}
