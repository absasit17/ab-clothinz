/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, RotateCcw, Sparkles, Lightbulb, ShoppingCart, Check } from 'lucide-react';
import { PRODUCTS } from '../data/fashionData';
import { Product } from '../types';

interface ProductPedestalProps {
  onAddToCart: (product: Product, size: string, color: { name: string; hex: string }) => void;
}

export default function ProductPedestal({ onAddToCart }: ProductPedestalProps) {
  const product = PRODUCTS.find((p) => p.isPedestalFeatured) || PRODUCTS[3];
  const angles = product.pedestalAngleImages || [product.image];

  const [activeAngle, setActiveAngle] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || 'S');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [isAdded, setIsAdded] = useState(false);

  // Studio Lighting states
  const [spotlight, setSpotlight] = useState<'front' | 'left' | 'right'>('front');
  const [showFabricZoom, setShowFabricZoom] = useState(false);

  // Drag interaction states
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragStartAngle = useRef(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartX.current = e.clientX;
    dragStartAngle.current = activeAngle;
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartX.current;
    const pixelInterval = 40; // Pixels dragged to trigger next angle
    const angleOffset = Math.floor(deltaX / pixelInterval);
    let newAngle = (dragStartAngle.current - angleOffset) % angles.length;
    if (newAngle < 0) {
      newAngle += angles.length;
    }
    setActiveAngle(newAngle);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch handlers for mobile devices
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    if (e.touches[0]) {
      dragStartX.current = e.touches[0].clientX;
    }
    dragStartAngle.current = activeAngle;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !e.touches[0]) return;
    const deltaX = e.touches[0].clientX - dragStartX.current;
    const pixelInterval = 30; // Sensitive for mobile touch
    const angleOffset = Math.floor(deltaX / pixelInterval);
    let newAngle = (dragStartAngle.current - angleOffset) % angles.length;
    if (newAngle < 0) {
      newAngle += angles.length;
    }
    setActiveAngle(newAngle);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, activeAngle]);

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  // Dynamic filter string for simulating studio spot lights
  const getLightFilter = () => {
    let brightness = 'brightness(0.9)';
    let sepia = 'sepia(0.05)';
    let contrast = 'contrast(1.1)';

    if (spotlight === 'front') {
      brightness = 'brightness(1.05)';
      contrast = 'contrast(1.12)';
    } else if (spotlight === 'left') {
      brightness = 'brightness(0.95) contrast(1.18)';
    } else if (spotlight === 'right') {
      brightness = 'brightness(1.0) saturate(1.05)';
    }

    return `${brightness} ${sepia} ${contrast}`;
  };

  // Simulate directional lighting casting box shadows on the pedestal image container
  const getLightShadowStyle = () => {
    if (spotlight === 'left') {
      return 'shadow-[20px_0_40px_-15px_rgba(212,175,55,0.15)]';
    }
    if (spotlight === 'right') {
      return 'shadow-[-20px_0_40px_-15px_rgba(212,175,55,0.15)]';
    }
    return 'shadow-[0_20px_40px_-15px_rgba(255,255,255,0.1)]';
  };

  return (
    <section id="pedestal" className="relative bg-neutral-950 py-24 md:py-36 overflow-hidden border-t border-neutral-900 select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <span className="text-[10px] font-mono tracking-[0.45em] text-zinc-400 uppercase pl-[0.45em]">
            VIRTUAL ATELIER
          </span>
          <h2 className="text-3xl md:text-5xl font-serif tracking-[0.1em] text-white mt-4 font-bold">
            360° PEDESTAL SHOWCASE
          </h2>
          <div className="w-16 h-[1.5px] bg-white/40 mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Interactive 3D Showcase (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            {/* Spotlight direction controls */}
            <div className="flex gap-4 mb-6 glass-card rounded-full p-1.5 z-20">
              <span className="text-[8px] font-mono text-zinc-500 flex items-center px-3 tracking-widest uppercase">
                <Lightbulb size={11} className="mr-1.5 text-white/50" /> SPOTLIGHT
              </span>
              {(['left', 'front', 'right'] as const).map((spot) => (
                <button
                  key={spot}
                  onClick={() => setSpotlight(spot)}
                  className={`text-[9px] font-mono tracking-widest uppercase px-4 py-1.5 rounded-full transition-all ${
                    spotlight === spot
                      ? 'bg-white/10 text-white font-semibold border border-white/20'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {spot}
                </button>
              ))}
            </div>

            {/* Rotating Scene Platform */}
            <div className="relative w-full aspect-square max-w-[500px] flex items-center justify-center">
              
              {/* Glow Behind Pedestal */}
              <div className="absolute inset-0 pedestal-glow rounded-full scale-125 z-0 pointer-events-none" />

              {/* Dynamic light shaft representation */}
              <div className={`absolute top-0 w-1 h-3/4 bg-gradient-to-b from-white/10 to-transparent transition-all duration-1000 origin-top pointer-events-none z-10 ${
                spotlight === 'left' ? 'rotate-[-25deg] left-[35%]' :
                spotlight === 'right' ? 'rotate-[25deg] right-[35%]' :
                'rotate-0 left-1/2 -translate-x-1/2'
              }`} />

              {/* Pedestal Base Ring (Back half) */}
              <div className="absolute bottom-[10%] w-[80%] h-16 border-t-2 border-dashed border-zinc-800 rounded-full scale-y-[0.35] pointer-events-none z-0" />

              {/* Interactive Clothing Model Image Wrapper */}
              <div
                onMouseDown={handleMouseDown}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={() => setIsDragging(false)}
                className={`hover-drag cursor-grab active:cursor-grabbing w-[85%] h-[85%] relative z-10 overflow-hidden rounded-2xl glass-card transition-shadow duration-1000 flex items-center justify-center ${getLightShadowStyle()}`}
              >
                <AnimatePresence mode="wait">
                  {!showFabricZoom ? (
                    <motion.div
                      key={activeAngle}
                      initial={{ opacity: 0.8 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0.8 }}
                      transition={{ duration: 0.2 }}
                      className="w-full h-full"
                    >
                      <img
                        src={angles[activeAngle]}
                        alt={`${product.name} angle ${activeAngle}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-all duration-700 select-none pointer-events-none"
                        style={{ filter: getLightFilter() }}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="fabric-zoom"
                      initial={{ opacity: 0, scale: 1.15 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.15 }}
                      transition={{ duration: 0.5 }}
                      className="absolute inset-0 w-full h-full bg-cover bg-center"
                      style={{
                        backgroundImage: `url(${angles[3]})`, // Highly detailed macro shot
                        filter: 'contrast(1.2) brightness(1.1) saturate(0.9)'
                      }}
                    />
                  )}
                </AnimatePresence>

                {/* Drag Cue Overlay */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 glass-card px-4 py-2 rounded-full text-[8px] font-mono tracking-widest text-zinc-300 flex items-center gap-2 pointer-events-none select-none">
                  <RotateCcw size={10} className="animate-spin text-white/50" />
                  DRAG LEFT / RIGHT TO ROTATE
                </div>

                {/* Active Angle telemetry */}
                <div className="absolute top-4 left-4 font-mono text-[8px] text-zinc-500 tracking-widest">
                  <span>CAMERA_ANGLE: 0{activeAngle + 1}_DEG</span>
                </div>
              </div>

              {/* Pedestal Solid Base (Front half overlay) */}
              <div className="absolute bottom-[5%] w-[85%] h-20 bg-gradient-to-b from-neutral-900/60 to-neutral-950 border-t border-zinc-800 rounded-full scale-y-[0.35] pointer-events-none z-15 shadow-2xl flex items-center justify-center">
                {/* Embedded brand mark */}
                <span className="text-[7px] font-mono tracking-[0.4em] text-zinc-600 mt-4 uppercase pl-[0.4em]">
                  AB COUTURE PLATFORM
                </span>
              </div>
            </div>

            {/* Platform Control Buttons */}
            <div className="flex gap-4 mt-12 z-20">
              <button
                onClick={() => setShowFabricZoom(!showFabricZoom)}
                className={`hover-magnetic border px-6 py-3 rounded-full text-[10px] font-sans font-semibold tracking-widest uppercase transition-all ${
                  showFabricZoom
                    ? 'bg-white border-white text-black font-semibold'
                    : 'bg-transparent border-white/20 text-zinc-300 hover:border-white hover:text-white'
                }`}
              >
                {showFabricZoom ? '✕ CLOSE FABRIC ZOOM' : '🔍 MACRO FABRIC CLOSE-UP'}
              </button>
              <button
                onClick={() => {
                  setShowFabricZoom(false);
                  setActiveAngle(0);
                }}
                className="hover-magnetic w-11 h-11 border border-white/20 hover:border-white text-zinc-400 hover:text-white rounded-full flex items-center justify-center transition-colors"
                aria-label="Reset rotation"
              >
                <RefreshCw size={13} />
              </button>
            </div>
          </div>

          {/* Right Column: Custom Specifications Panel (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col">
            
            {/* Category tag */}
            <span className="text-[10px] font-mono tracking-[0.4em] text-zinc-400 uppercase">
              {product.category} ⎯ MONOLITH EDITION
            </span>

            {/* Product Title */}
            <h3 className="text-3xl md:text-4.5xl font-serif text-white tracking-widest font-bold mt-3 leading-tight">
              {product.name}
            </h3>

            {/* Price Tag */}
            <span className="text-lg md:text-xl font-mono text-zinc-300 tracking-wider mt-4">
              ${product.price.toLocaleString()} USD
            </span>

            {/* Underline separator */}
            <div className="w-full h-[1px] bg-white/10 my-8" />

            {/* Description */}
            <p className="text-xs md:text-sm text-zinc-400 font-sans tracking-wide leading-relaxed font-light">
              {product.description}
            </p>

            {/* Specifications List */}
            <div className="mt-8 space-y-3.5">
              <div className="flex items-center justify-between text-xs py-1 border-b border-white/10 font-sans font-light">
                <span className="text-zinc-500">Fabric Composition</span>
                <span className="text-zinc-300 text-right">{product.details.fabric}</span>
              </div>
              <div className="flex items-center justify-between text-xs py-1 border-b border-white/10 font-sans font-light">
                <span className="text-zinc-500">Care Instructions</span>
                <span className="text-zinc-300 text-right">{product.details.care}</span>
              </div>
              <div className="flex items-center justify-between text-xs py-1 border-b border-white/10 font-sans font-light">
                <span className="text-zinc-500">Tailoring Origin</span>
                <span className="text-zinc-300 text-right">{product.details.origin}</span>
              </div>
              <div className="flex items-center justify-between text-xs py-1 border-b border-white/10 font-sans font-light">
                <span className="text-zinc-500">Fit Specification</span>
                <span className="text-zinc-300 text-right">{product.details.fit}</span>
              </div>
            </div>

            {/* Purchase Options */}
            <div className="mt-10 flex flex-col gap-6">
              
              {/* Color Selector */}
              <div className="flex flex-col gap-3">
                <span className="text-[9px] font-mono text-zinc-500 tracking-widest uppercase">
                  ATELIER COLOR: {selectedColor.name}
                </span>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={`w-7 h-7 rounded-full flex items-center justify-center border transition-all ${
                        selectedColor.name === color.name
                          ? 'border-white scale-110'
                          : 'border-white/10 hover:border-white/40'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      aria-label={`Select color ${color.name}`}
                    >
                      {selectedColor.name === color.name && (
                        <div className="w-1.5 h-1.5 bg-white rounded-full mix-blend-difference" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="flex flex-col gap-3">
                <span className="text-[9px] font-mono text-zinc-500 tracking-widest uppercase">
                  MEASURE/SIZE: {selectedSize}
                </span>
                <div className="flex gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-10 h-10 rounded-full text-xs font-mono border transition-all ${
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

              {/* Add To Cart */}
              <button
                onClick={handleAdd}
                className={`cta-button hover-magnetic w-full py-4.5 rounded-full font-sans font-semibold tracking-widest text-xs uppercase flex items-center justify-center gap-3 transition-all ${
                  isAdded
                    ? 'bg-emerald-500 text-white border-emerald-500 shadow-lg shadow-emerald-500/10'
                    : 'bg-transparent text-white'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check size={14} className="animate-bounce" /> ADDED TO RESERVATION
                  </>
                ) : (
                  <>
                    <ShoppingCart size={14} /> RESERVE PIECE
                  </>
                )}
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
