/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, Sparkles, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '../utils/supabase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (userEmail: string) => void;
}

export default function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name || undefined,
            }
          }
        });

        if (error) throw error;
        
        if (data.user) {
          setSuccessMsg('Account created successfully! You can now sign in.');
          setIsSignUp(false);
          setPassword('');
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        if (data.user) {
          setSuccessMsg('Signed in successfully!');
          onSuccess(data.user.email || '');
          setTimeout(() => {
            onClose();
          }, 1500);
        }
      }
    } catch (err: any) {
      console.error('Supabase Auth error:', err);
      setErrorMsg(err.message || 'An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
          id="auth-modal-backdrop"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 180 }}
          className="relative w-full max-w-md bg-neutral-950 border border-neutral-900 rounded-3xl p-8 md:p-10 shadow-2xl z-10 overflow-hidden"
          id="auth-modal-window"
        >
          {/* Top light beam */}
          <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors"
            aria-label="Close modal"
            id="auth-modal-close"
          >
            <X size={18} />
          </button>

          {/* Logo & Header */}
          <div className="text-center mb-8">
            <span className="text-2xl font-serif font-semibold tracking-[-0.05em] text-white">
              AB
            </span>
            <span className="text-[7px] font-serif tracking-[0.4em] text-gold-300 mt-1 block uppercase pl-[0.4em]">
              CLOTHINZ
            </span>
            <h2 className="text-xl md:text-2xl font-serif text-white tracking-wide mt-4">
              {isSignUp ? 'Create Couture Account' : 'Sign In To Atelier'}
            </h2>
            <p className="text-xs text-zinc-500 tracking-wider font-light mt-1">
              {isSignUp ? 'Join for exclusive access to archival runway releases' : 'Access your couture reservations and private portal'}
            </p>
          </div>

          {/* Notification Alerts */}
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-red-950/30 border border-red-900/50 rounded-xl flex items-start gap-3 text-red-200 text-xs leading-relaxed"
              id="auth-error-alert"
            >
              <AlertCircle size={16} className="text-red-400 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </motion.div>
          )}

          {successMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-emerald-950/30 border border-emerald-900/50 rounded-xl flex items-start gap-3 text-emerald-200 text-xs leading-relaxed"
              id="auth-success-alert"
            >
              <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </motion.div>
          )}

          {/* Auth Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div>
                <label className="block text-[10px] font-mono tracking-widest text-zinc-400 uppercase mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Abbasit"
                    className="w-full bg-neutral-900/40 border border-neutral-800 focus:border-gold-400/50 rounded-xl py-3.5 pl-11 pr-4 text-xs text-white placeholder-zinc-600 tracking-wider focus:outline-none transition-colors"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-mono tracking-widest text-zinc-400 uppercase mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-neutral-900/40 border border-neutral-800 focus:border-gold-400/50 rounded-xl py-3.5 pl-11 pr-4 text-xs text-white placeholder-zinc-600 tracking-wider focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono tracking-widest text-zinc-400 uppercase mb-2">
                Password
              </label>
              <div className="relative">
                <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-neutral-900/40 border border-neutral-800 focus:border-gold-400/50 rounded-xl py-3.5 pl-11 pr-4 text-xs text-white placeholder-zinc-600 tracking-wider focus:outline-none transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 bg-white hover:bg-neutral-100 disabled:bg-zinc-700 text-black font-sans font-semibold tracking-widest text-xs py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group shadow-xl"
              id="auth-submit-btn"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  {isSignUp ? 'REGISTER ACCOUNT' : 'SECURE ATELIER SIGN IN'}
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
                </>
              )}
            </button>
          </form>

          {/* Toggle View Link */}
          <div className="mt-8 text-center">
            <button
              onClick={() => {
                setIsSignUp(!isSignUp);
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className="text-[10px] font-mono tracking-widest text-zinc-500 hover:text-gold-300 transition-colors uppercase"
              id="auth-toggle-mode"
            >
              {isSignUp 
                ? 'Already have an Atelier account? Sign In' 
                : "Don't have an account? Sign Up"
              }
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
