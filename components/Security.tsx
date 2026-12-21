'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Lock, EyeOff, Server, CheckCircle2 } from 'lucide-react';

export default function Security() {
  const points = [
    {
      icon: ShieldCheck,
      title: "Confidentialité Absolue",
      description: "Vos photos, messages et souvenirs de couple sont strictement privés et ne sont jamais partagés ni revendus."
    },
    {
      icon: Lock,
      title: "Chiffrement de Bout en Bout",
      description: "Toutes vos données intimes sont protégées par des protocoles cryptographiques de pointe."
    },
    {
      icon: EyeOff,
      title: "Zéro Publicité, Zéro Trace",
      description: "Profitez d'un espace sain et bienveillant, entièrement dédié à votre couple sans distractions publicitaires."
    },
    {
      icon: Server,
      title: "Sauvegarde Cloud Sécurisée",
      description: "Vos souvenirs sont synchronisés en temps réel et sauvegardés en toute sécurité dans le cloud."
    }
  ];

  return (
    <section id="connection" className="py-28 relative">
      <div className="absolute inset-0 bg-slate-950/40 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <span className="px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-300 text-xs font-semibold uppercase tracking-wider">
              Intimité & Sécurité
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Votre amour mérite un sanctuaire <span className="bg-gradient-to-r from-pink-400 to-rose-300 bg-clip-text text-transparent">sécurisé</span>
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              LoveFlow accorde une importance absolue à votre vie privée. Votre espace de couple est un jardin secret inviolable.
            </p>
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-slate-200 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-pink-400 shrink-0" />
                <span>Conforme RGPD & Protection des données personnelles</span>
              </div>
              <div className="flex items-center gap-3 text-slate-200 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-pink-400 shrink-0" />
                <span>Accès protégé par code secret ou biométrie</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {points.map((p, idx) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-panel rounded-2xl p-6 border border-pink-500/20 space-y-4 shadow-xl"
                >
                  <div className="w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{p.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{p.description}</p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
