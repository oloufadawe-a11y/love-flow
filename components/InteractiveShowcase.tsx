'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, ExternalLink, Sparkles, Calendar, MessageCircle, ShieldCheck, Flame } from 'lucide-react';

const APP_LINK = "https://ais-pre-262ybkfh7guwar3vpvut6g-408128314000.europe-west2.run.app/?status=approved&source=flutterwave";

export default function InteractiveShowcase() {
  const [activeTab, setActiveTab] = useState<'dates' | 'questions' | 'memories'>('dates');

  return (
    <section id="showcase" className="py-28 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-600/10 blur-[160px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-300 text-xs font-semibold uppercase tracking-wider">
            Immersion Interactive LoveFlow
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Explorez les fonctionnalités phares de <span className="bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400 bg-clip-text text-transparent">LoveFlow</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Découvrez comment LoveFlow réinvente la complicité au sein de votre couple jour après jour.
          </p>

          {/* Tab Switcher */}
          <div className="flex items-center justify-center gap-2 sm:gap-4 pt-6">
            <button
              onClick={() => setActiveTab('dates')}
              className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                activeTab === 'dates'
                  ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg shadow-pink-600/30'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              Rendez-vous & Dates
            </button>
            <button
              onClick={() => setActiveTab('questions')}
              className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                activeTab === 'questions'
                  ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg shadow-pink-600/30'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              Questions Intimes
            </button>
            <button
              onClick={() => setActiveTab('memories')}
              className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                activeTab === 'memories'
                  ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg shadow-pink-600/30'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              Journal Souvenirs
            </button>
          </div>
        </div>

        {/* Showcase Container */}
        <div className="max-w-5xl mx-auto">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-panel rounded-3xl p-6 sm:p-10 border border-pink-500/20 shadow-2xl relative overflow-hidden"
          >
            {activeTab === 'dates' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 text-pink-400 text-xs font-medium">
                    <Calendar className="w-4 h-4" /> Planificateur de Date Night
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    Ne manquez plus jamais l&apos;occasion de surprendre votre moitié
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Générez des idées de rendez-vous originales adaptées à vos goûts, réservez en un clin d&apos;œil et partagez le compte à rebours excitant.
                  </p>
                  <div className="pt-4">
                    <a
                      href={APP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 text-white font-semibold text-sm shadow-lg shadow-pink-600/30 hover:scale-105 transition-all"
                    >
                      <span>Ouvrir LoveFlow</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                    <span className="text-xs text-pink-400 font-semibold">Prochain Date Night</span>
                    <span className="px-2.5 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-bold">Dans 2 jours</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Activité</span>
                      <span className="text-white font-bold">Atelier Poterie & Dégustation de Vins</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Lieu</span>
                      <span className="text-slate-200">Le Petit Atelier, Paris 11e</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Statut</span>
                      <span className="text-emerald-400 font-semibold">Confirmé par les deux ❤️</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'questions' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-medium">
                    <MessageCircle className="w-4 h-4" /> Connexion & Révélations
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    Des questions profondes pour se redécouvrir chaque jour
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Débloquez des conversations intimes et stimulantes. Répondez chacun de votre côté pour découvrir les réponses de l&apos;autre en même temps.
                  </p>
                  <div className="pt-4">
                    <a
                      href={APP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 text-white font-semibold text-sm shadow-lg shadow-pink-600/30 hover:scale-105 transition-all"
                    >
                      <span>Lancer l&apos;application</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                    <span className="text-sm font-bold text-white">Question du Jour #142</span>
                    <span className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold">Répondu</span>
                  </div>
                  <p className="text-sm font-medium text-pink-200 italic">
                    &ldquo;Quel est le moment le plus drôle ou inattendu que nous avons partagé en voyage ?&rdquo;
                  </p>
                  <div className="pt-2 text-xs text-slate-400 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-pink-400" />
                    <span>Vos deux réponses ont été synchronisées !</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'memories' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 text-xs font-medium">
                    <Heart className="w-4 h-4 fill-rose-400" /> Journal d&apos;Amour
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    Gravez vos plus beaux souvenirs dans un album infini
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Conservez vos photos, vos petits mots doux et vos dates anniversaires dans un espace privé conçu exclusivement pour votre couple.
                  </p>
                  <div className="pt-4">
                    <a
                      href={APP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 text-white font-semibold text-sm shadow-lg shadow-pink-600/30 hover:scale-105 transition-all"
                    >
                      <span>Explorer LoveFlow</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                    <span className="text-sm font-bold text-white">Album 2026</span>
                    <span className="text-xs text-pink-400 font-semibold">124 Souvenirs</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      "https://picsum.photos/seed/love1/150/150",
                      "https://picsum.photos/seed/love2/150/150",
                      "https://picsum.photos/seed/love3/150/150"
                    ].map((src, i) => (
                      <div key={i} className="h-24 rounded-xl overflow-hidden bg-slate-800 border border-slate-700 relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={src} alt="Memory" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
