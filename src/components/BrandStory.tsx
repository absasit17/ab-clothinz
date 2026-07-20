/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { STORY_SLIDES } from '../data/fashionData';

export default function BrandStory() {
  return (
    <section id="story" className="relative bg-neutral-950 py-24 md:py-36 overflow-hidden border-t border-neutral-950 select-none">
      
      {/* Background Ambient Text & Parallax Details */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.02] flex items-center justify-center">
        <span className="text-[18vw] font-serif tracking-[0.2em] font-extrabold select-none leading-none">AB</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-24 md:mb-32">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.8, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-[10px] md:text-xs font-mono tracking-[0.45em] text-gold-400 uppercase pl-[0.45em]"
          >
            THE PHILOSOPHY
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-3xl md:text-5xl font-serif tracking-[0.1em] text-white mt-4 font-bold"
          >
            BEYOND APPAREL
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-16 h-[1.5px] bg-white/40 mt-6"
          />
        </div>

        {/* Narrative Flow */}
        <div className="flex flex-col gap-32 md:gap-48">
          {STORY_SLIDES.map((slide, index) => {
            const isLeft = slide.align === 'left';
            return (
              <div
                key={slide.id}
                className={`flex flex-col ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                } items-center justify-between gap-12 md:gap-20`}
              >
                
                {/* Image Panel with Crop-Mask Reveal */}
                <div className="w-full md:w-1/2 relative group">
                  <motion.div
                    initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                    whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-neutral-900 border border-neutral-900/60 shadow-2xl"
                  >
                    {/* Image */}
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.8 }}
                      className="w-full h-full bg-cover bg-center"
                      style={{ backgroundImage: `url(${slide.image})` }}
                    />
                    
                    {/* Glass Overlay shading */}
                    <div className="absolute inset-0 bg-neutral-950/10 group-hover:bg-neutral-950/0 transition-colors duration-700" />
                  </motion.div>

                  {/* Gigantic Typographic Ambient Accent (e.g., FORM, CRAFT) */}
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8, x: isLeft ? -50 : 50 }}
                    whileInView={{ opacity: 0.08, scale: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    className={`absolute -top-12 ${
                      isLeft ? '-left-8 md:-left-16' : '-right-8 md:-right-16'
                    } text-7xl md:text-9xl font-sans font-black tracking-widest text-white pointer-events-none select-none z-[-1]`}
                  >
                    {slide.accentText}
                  </motion.span>
                </div>

                {/* Narrative Text */}
                <div className="w-full md:w-5/12 flex flex-col justify-center">
                  <motion.span
                    initial={{ opacity: 0, x: isLeft ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-[9px] font-mono tracking-widest text-gold-400 uppercase"
                  >
                    {slide.subtitle}
                  </motion.span>
                  
                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="text-2xl md:text-3.5xl font-serif tracking-widest text-white mt-3 font-semibold leading-snug"
                  >
                    {slide.title}
                  </motion.h3>

                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="w-12 h-[1px] bg-white/10 my-6 origin-left"
                  />

                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.75 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.25 }}
                    className="text-xs md:text-sm text-zinc-400 font-sans tracking-wide leading-relaxed font-light"
                  >
                    {slide.description}
                  </motion.p>

                  {/* Technical Specifications Sub-note to look highly polished & architectural */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.4 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-[8px] font-mono text-zinc-500 tracking-wider"
                  >
                    <span>METRIC: THREAD_COUNT_500+</span>
                    <span>ORIGIN: EEC_LICENSED</span>
                    <span>LOT: {index + 104}⎯A</span>
                  </motion.div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
