/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, ShoppingBag, ArrowRight, User, LogOut, Shield } from 'lucide-react';
import { motion, useScroll } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenMenu: () => void;
  userEmail: string | null;
  onOpenAuth: () => void;
  onLogout: () => void;
  onOpenAdmin: () => void;
}

export default function Navbar({
  cartCount,
  onOpenCart,
  onOpenMenu,
  userEmail,
  onOpenAuth,
  onLogout,
  onOpenAdmin
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  const isAdmin = userEmail?.toLowerCase() === 'abbasit78t@gmail.com';

  return (
    <>
      {/* Editorial Announcement Bar */}
      <div className="bg-neutral-950 text-neutral-300 py-2 border-b border-neutral-900 text-[10px] font-mono tracking-[0.35em] uppercase flex items-center justify-center gap-6 relative z-50 overflow-hidden select-none">
        <motion.div
          animate={{ x: ['10%', '-10%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="flex gap-16 whitespace-nowrap"
        >
          <span>AUTUMN / WINTER 2026 COUTURE SHOW PREMIERE AT MILAN FASHION WEEK</span>
          <span>COMPLIMENTARY WORLDWIDE ARCHIVAL WHITE-GLOVE INSURED COURIER DELIVERY</span>
          <span>THE NEW VANGUARD SHADOW PIECES NOW OPEN FOR PRIVATE RESERVATIONS</span>
        </motion.div>
      </div>

      {/* Main Navigation Header */}
      <motion.header
        className={`sticky top-0 w-full z-40 transition-all duration-500 ${
          isScrolled
            ? 'glass-nav py-3 md:py-4'
            : 'bg-transparent border-b border-white/5 py-5 md:py-7'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Left Menu Button */}
          <button
            onClick={onOpenMenu}
            className="hover-magnetic flex items-center gap-3 group text-zinc-400 hover:text-white transition-colors"
            aria-label="Open menu"
          >
            <div className="w-9 h-9 rounded-full flex items-center justify-center border border-zinc-900 group-hover:border-gold-400/50 transition-colors bg-black/40">
              <Menu size={15} className="group-hover:rotate-180 transition-transform duration-500" />
            </div>
            <span className="hidden md:inline-block text-[10px] font-mono tracking-[0.25em] uppercase text-zinc-400 group-hover:text-gold-300 transition-colors">
              Menu
            </span>
          </button>

          {/* Center Brand Logo */}
          <a
            href="#"
            className="flex flex-col items-center select-none"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="text-3xl md:text-4.5xl font-serif font-medium tracking-[-0.05em] text-white relative leading-none">
              AB
            </span>
            <span className="text-[8px] md:text-[9px] font-serif tracking-[0.35em] text-gold-300 mt-1.5 uppercase pl-[0.35em] leading-none">
              CLOTHINZ
            </span>
          </a>

          {/* Right Controls */}
          <div className="flex items-center gap-4 md:gap-6">
            {/* Admin Console Entry (Only for abbasit78t@gmail.com) */}
            {isAdmin && (
              <button
                onClick={onOpenAdmin}
                className="hover-magnetic flex items-center gap-2 group text-gold-400 hover:text-white transition-colors"
                aria-label="Open Admin Console"
                id="navbar-admin-btn"
              >
                <div className="w-9 h-9 rounded-full flex items-center justify-center border border-gold-900/40 group-hover:border-gold-400 transition-colors bg-gold-950/20">
                  <Shield size={13} className="text-gold-400 group-hover:scale-110 transition-transform" />
                </div>
                <span className="hidden lg:inline-block text-[9px] font-mono tracking-[0.2em] uppercase text-gold-400 group-hover:text-white transition-colors">
                  Console
                </span>
              </button>
            )}

            {/* Auth / Account Action */}
            {userEmail ? (
              <div className="flex items-center gap-2 md:gap-3">
                {/* Profile indicator */}
                <div 
                  className="hidden xl:flex flex-col items-end text-right select-none"
                  title={`Signed in as ${userEmail}`}
                >
                  <span className="text-[8px] font-mono tracking-widest text-zinc-500 uppercase">ATELIER MEMBER</span>
                  <span className="text-[10px] text-zinc-300 font-serif font-light truncate max-w-[120px]">
                    {userEmail.split('@')[0]}
                  </span>
                </div>

                <button
                  onClick={onLogout}
                  className="hover-magnetic flex items-center gap-2 group text-zinc-500 hover:text-white transition-colors"
                  aria-label="Sign Out"
                  id="navbar-signout-btn"
                >
                  <div className="w-9 h-9 rounded-full flex items-center justify-center border border-zinc-900 group-hover:border-zinc-500 transition-colors bg-black/40">
                    <LogOut size={13} />
                  </div>
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="hover-magnetic flex items-center gap-2 group text-zinc-400 hover:text-white transition-colors"
                aria-label="Sign In"
                id="navbar-signin-btn"
              >
                <span className="hidden md:inline-block text-[10px] font-mono tracking-[0.25em] uppercase text-zinc-400 group-hover:text-gold-300 transition-colors">
                  Sign In
                </span>
                <div className="w-9 h-9 rounded-full flex items-center justify-center border border-zinc-900 group-hover:border-gold-400/50 transition-colors bg-black/40">
                  <User size={14} />
                </div>
              </button>
            )}

            <button
              onClick={onOpenCart}
              className="hover-magnetic flex items-center gap-3 group text-zinc-400 hover:text-white transition-colors relative"
              aria-label="Open Cart"
              id="navbar-cart-btn"
            >
              <span className="hidden md:inline-block text-[10px] font-mono tracking-[0.25em] uppercase text-zinc-400 group-hover:text-gold-300 transition-colors">
                Cart
              </span>
              <div className="w-9 h-9 rounded-full flex items-center justify-center border border-zinc-900 group-hover:border-gold-400/50 transition-colors bg-black/40 relative">
                <ShoppingBag size={14} />
                {cartCount > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-4 h-4 bg-gold-400 text-black text-[9px] font-mono font-bold rounded-full flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.div>
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Dynamic scroll progress indicator */}
        <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-neutral-900">
          <motion.div
            className="h-full bg-gold-400 origin-left"
            style={{
              scaleX: useScroll().scrollYProgress,
            }}
          />
        </div>
      </motion.header>
    </>
  );
}
