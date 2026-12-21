'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles, ShieldCheck, ExternalLink, Calendar, MessageCircle, Star, Flame } from 'lucide-react';

const APP_LINK = "https://ais-pre-262ybkfh7guwar3vpvut6g-408128314000.europe-west2.run.app/?status=approved&source=flutterwave";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center justify-center">
      {/* Background radial gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-pink-600/20 blur-[140px] rounded-full pointer-events-none -z-10 animate-pulse-glow" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-rose-600/15 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e11d4810_1px,transparent_1px),linear-gradient(to_bottom,#e11d4810_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-center lg:text-left space-y-8"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-pink-500/10 via-rose-500/10 to-purple-500/10 border border-pink-500/20 text-pink-300 text-xs sm:text-sm font-medium shadow-inner">
              <span className="flex h-2 w-2 rounded-full bg-pink-400 animate-ping" />
              <Heart className="w-4 h-4 text-pink-400 fill-pink-400" />
              <span>LoveFlow &bull; Cultivez l&apos;amour au quotidien</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
              Transformez votre relation avec une <span className="bg-gradient-to-r from-pink-400 via-rose-300 to-purple-400 bg-clip-text text-transparent">complicité infinie</span>.
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              LoveFlow est l&apos;application haut de gamme conçue pour les couples qui souhaitent approfondir leur connexion, planifier des moments inoubliables, et nourrir leur flamme chaque jour.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href={APP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 text-white font-bold text-base shadow-xl shadow-pink-600/30 hover:shadow-pink-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 border border-pink-400/30 overflow-hidden"
              >
                <span className="absolute inset-0 bg-white/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span>Accéder à LoveFlow</span>
                <ExternalLink className="w-5 h-5 text-pink-200 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#features"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800/80 text-slate-200 font-semibold text-base border border-slate-700/80 backdrop-blur-md transition-all duration-300 hover:border-slate-600"
              >
                <span>Découvrir l&apos;expérience</span>
              </a>
            </div>

            {/* Trust highlights */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="space-y-1">
                <p className="text-2xl sm:text-3xl font-extrabold text-white">100%</p>
                <p className="text-xs text-slate-400">Privé & Sécurisé</p>
              </div>
              <div className="space-y-1 border-x border-slate-800 px-4">
                <p className="text-2xl sm:text-3xl font-extrabold text-white">+50K</p>
                <p className="text-xs text-slate-400">Couples épanouis</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl sm:text-3xl font-extrabold text-white">4.9/5</p>
                <p className="text-xs text-slate-400">Satisfaction</p>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Animated Motion Design Image / Interactive Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Glowing Backdrop Card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 rounded-3xl blur-xl opacity-40 animate-pulse-glow" />

            <div className="relative glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 border-pink-500/20">
              
              {/* Top Header Card */}
              <div className="flex items-center justify-between pb-6 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400">
                    <Heart className="w-5 h-5 fill-pink-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Connexion Active</h3>
                    <p className="text-xs text-pink-400 font-medium">Harmonie du couple : 98%</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-xs font-semibold">
                  Jour #842 ❤️
                </span>
              </div>

              {/* Animated Floating Motion Card 1 */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-3"
              >
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Prochain Rendez-vous Surprise</span>
                  <span className="flex items-center gap-1 text-pink-400 font-semibold">
                    <Calendar className="w-3.5 h-3.5" /> Ce samedi
                  </span>
                </div>
                <p className="text-sm font-bold text-white">Dîner aux chandelles & Rooftop</p>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '85%' }}
                    transition={{ duration: 1 }}
                    className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full"
                  />
                </div>
              </motion.div>

              {/* Animated Floating Motion Card 2 */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="bg-gradient-to-r from-pink-950/60 to-purple-950/60 border border-pink-500/20 rounded-2xl p-4 flex items-center justify-between shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-pink-500/20 flex items-center justify-center text-pink-300">
                    <Flame className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Défi du jour</h4>
                    <p className="text-xs text-slate-300">Partagez votre meilleur souvenir</p>
                  </div>
                </div>
                <a
                  href={APP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs font-semibold shadow-md shadow-pink-600/30 transition-all flex items-center gap-1.5"
                >
                  <span>Ouvrir</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </motion.div>

              {/* Verified Badge footer */}
              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/80">
                <span className="flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>Noté 4.9/5 par les couples</span>
                </span>
                <span className="text-pink-400 font-medium">LoveFlow Ready</span>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
