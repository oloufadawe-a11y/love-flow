'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ArrowRight, Menu, X, Sparkles, ExternalLink } from 'lucide-react';

const APP_LINK = "https://ais-pre-262ybkfh7guwar3vpvut6g-408128314000.europe-west2.run.app/?status=approved&source=flutterwave";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/80 backdrop-blur-xl border-b border-pink-950/40 shadow-2xl shadow-pink-950/20 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-pink-600 via-rose-500 to-purple-600 p-0.5 shadow-lg shadow-pink-500/30 group-hover:shadow-pink-500/50 transition-all duration-300">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Heart className="w-5 h-5 text-pink-400 fill-pink-500/20 group-hover:scale-110 transition-transform duration-300" />
            </div>
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-pink-100 to-rose-300 bg-clip-text text-transparent">
              LoveFlow<span className="text-pink-500">.</span>
            </span>
            <span className="block text-[10px] tracking-widest text-pink-400 font-semibold uppercase">
              Couple & Complicité
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-slate-300 hover:text-pink-300 transition-colors">
            Fonctionnalités
          </a>
          <a href="#showcase" className="text-sm font-medium text-slate-300 hover:text-pink-300 transition-colors">
            Expérience
          </a>
          <a href="#connection" className="text-sm font-medium text-slate-300 hover:text-pink-300 transition-colors">
            Connexion
          </a>
          <a href="#pricing" className="text-sm font-medium text-slate-300 hover:text-pink-300 transition-colors">
            Tarifs
          </a>
          <a href="#testimonials" className="text-sm font-medium text-slate-300 hover:text-pink-300 transition-colors">
            Témoignages
          </a>
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={APP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 text-white font-semibold text-sm shadow-lg shadow-pink-600/30 hover:shadow-pink-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 border border-pink-400/30 overflow-hidden"
          >
            <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span>Accéder à LoveFlow</span>
            <ExternalLink className="w-4 h-4 text-pink-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-950/95 backdrop-blur-2xl border-b border-pink-950 px-6 py-6 space-y-4"
          >
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-slate-300 hover:text-pink-300 py-2"
            >
              Fonctionnalités
            </a>
            <a
              href="#showcase"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-slate-300 hover:text-pink-300 py-2"
            >
              Expérience
            </a>
            <a
              href="#connection"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-slate-300 hover:text-pink-300 py-2"
            >
              Connexion
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-slate-300 hover:text-pink-300 py-2"
            >
              Tarifs
            </a>
            <a
              href="#testimonials"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-slate-300 hover:text-pink-300 py-2"
            >
              Témoignages
            </a>
            <div className="pt-4 border-t border-slate-800">
              <a
                href={APP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 text-white font-semibold text-center shadow-lg shadow-pink-600/30"
              >
                <span>Accéder à LoveFlow</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
