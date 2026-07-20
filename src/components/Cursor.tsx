/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function Cursor({ show = true }: { show?: boolean }) {
  const [cursorType, setCursorType] = useState<'default' | 'view' | 'drag' | 'magnetic' | 'close'>('default');
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 40, stiffness: 400, mass: 0.4 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if pointer is fine (desktop/mouse)
    const mediaQuery = window.matchMedia('(pointer: fine)');
    setIsMobile(!mediaQuery.matches);

    const handleQueryChange = (e: MediaQueryListEvent) => {
      setIsMobile(!e.matches);
    };

    mediaQuery.addEventListener('change', handleQueryChange);

    if (!mediaQuery.matches) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const hoverView = target.closest('.hover-view');
      const hoverDrag = target.closest('.hover-drag');
      const hoverMagnetic = target.closest('.hover-magnetic');
      const hoverClose = target.closest('.hover-close');

      if (hoverClose) {
        setCursorType('close');
      } else if (hoverView) {
        setCursorType('view');
      } else if (hoverDrag) {
        setCursorType('drag');
      } else if (hoverMagnetic) {
        setCursorType('magnetic');
      } else {
        setCursorType('default');
      }
    };

    const handleMouseLeaveWindow = () => {
      setIsVisible(false);
    };

    const handleMouseEnterWindow = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);

    // Apply cursor-enabled class to body based on show
    if (show) {
      document.body.classList.add('custom-cursor-enabled');
    } else {
      document.body.classList.remove('custom-cursor-enabled');
    }

    return () => {
      mediaQuery.removeEventListener('change', handleQueryChange);
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
      document.body.classList.remove('custom-cursor-enabled');
    };
  }, [cursorX, cursorY, isVisible, show]);

  if (isMobile || !isVisible || !show) return null;

  const variants = {
    default: {
      width: 10,
      height: 10,
      backgroundColor: 'rgb(201, 169, 106)',
      border: '0px solid rgba(255, 255, 255, 0)',
    },
    view: {
      width: 90,
      height: 90,
      backgroundColor: 'rgba(247, 245, 242, 0.95)',
      border: '1px solid rgba(201, 169, 106, 0.5)',
      mixBlendMode: 'difference' as const,
    },
    drag: {
      width: 90,
      height: 90,
      backgroundColor: 'rgba(10, 10, 10, 0.85)',
      border: '1px solid rgba(201, 169, 106, 0.6)',
    },
    magnetic: {
      width: 50,
      height: 50,
      backgroundColor: 'rgba(201, 169, 106, 0.15)',
      border: '1.5px solid rgb(201, 169, 106)',
    },
    close: {
      width: 60,
      height: 60,
      backgroundColor: 'rgba(239, 68, 68, 0.1)',
      border: '1.5px solid rgb(239, 68, 68)',
    }
  };

  return (
    <>
      {/* Lagging outer smooth bubble */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[100000] flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        animate={cursorType}
        variants={variants}
        transition={{ type: 'spring', damping: 25, stiffness: 220, mass: 0.8 }}
      >
        {cursorType === 'view' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] font-sans font-bold tracking-widest text-black uppercase"
          >
            Explore
          </motion.span>
        )}
        {cursorType === 'drag' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] font-mono font-medium tracking-wider text-gold-300 uppercase flex flex-col items-center gap-0.5"
          >
            <span>◀ DRAG ▶</span>
            <span className="text-[7px] text-zinc-500">360° VIEW</span>
          </motion.span>
        )}
        {cursorType === 'close' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] font-mono font-bold text-red-500"
          >
            ✕
          </motion.span>
        )}
      </motion.div>

      {/* Immediate center precision point */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-gold-400 rounded-full pointer-events-none z-[100001] -translate-x-1/2 -translate-y-1/2"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      />
    </>
  );
}
