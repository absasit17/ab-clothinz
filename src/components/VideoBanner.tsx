/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Play, VolumeX } from 'lucide-react';

export default function VideoBanner() {
  // Reliable premium stock fashion clips
  const videoSrc = 'https://assets.mixkit.co/videos/preview/mixkit-woman-modeling-with-elegant-dress-41613-large.mp4';
  const fallbackImg = 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1200';

  return (
    <section className="relative h-[65vh] md:h-[80vh] w-full overflow-hidden bg-neutral-950 flex items-center justify-center select-none">
      
      {/* Autoplay Video Loop with fallback background image */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover brightness-[0.45] saturate-[0.8] contrast(1.1)"
          poster={fallbackImg}
          onError={(e) => {
            // Handle loading error by replacing with fallback background style
            const target = e.currentTarget;
            target.style.display = 'none';
          }}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      </div>

      {/* Aesthetic Grain and Lighting overlays */}
      <div className="absolute inset-0 bg-radial from-transparent via-neutral-950/30 to-neutral-950 pointer-events-none z-10" />

      {/* Floating details / technical look labels */}
      <div className="absolute top-10 left-10 z-20 hidden md:flex items-center gap-3 font-mono text-[8px] text-zinc-500 tracking-widest">
        <VolumeX size={12} className="text-zinc-600" />
        <span>MUTED AUTOMATIC PLAYBACK ⎯ RUNWAY LOOP B</span>
      </div>

      <div className="absolute top-10 right-10 z-20 hidden md:flex items-center gap-2 font-mono text-[8px] text-zinc-500 tracking-widest">
        <span>FPS: 60.00</span>
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
      </div>

      {/* Centered Premium Slogan Overlay */}
      <div className="relative z-20 text-center max-w-4xl px-6 flex flex-col items-center">
        
        {/* Dynamic quote visual line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="w-12 h-[1px] bg-white/40 mb-8"
        />

        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 0.8, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-[9px] md:text-xs font-mono tracking-[0.4em] text-white/80 uppercase pl-[0.4em] mb-4"
        >
          THE ESSENCE OF MOTION
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl md:text-5xl lg:text-6.5xl font-serif tracking-[0.15em] text-white font-black leading-tight"
        >
          MATERIAL GRAVITY
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 0.7, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xs md:text-sm text-zinc-300 font-sans tracking-wide leading-relaxed font-light max-w-lg mt-6"
        >
          Exploring how heavy wools, delicate silks, and structural tailoring adapt to human motion. A continuous cycle of sculptural design.
        </motion.p>

        {/* Dynamic play mark to make it look premium */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-8 flex items-center justify-center gap-2 text-[8px] font-mono tracking-widest text-gold-400"
        >
          <Play size={10} className="fill-gold-400 text-gold-400" />
          <span>PRESS PLAY TO INTEGRATE SOUNDS (OPTIONAL)</span>
        </motion.div>
      </div>

      {/* Bottom fade line */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-neutral-950 to-transparent pointer-events-none z-10" />
    </section>
  );
}
