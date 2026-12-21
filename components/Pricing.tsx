'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Check, ExternalLink, Sparkles } from 'lucide-react';

const APP_LINK = "https://ais-pre-262ybkfh7guwar3vpvut6g-408128314000.europe-west2.run.app/?status=approved&source=flutterwave";

const plans = [
  {
    name: "Découverte Duo",
    price: "0€",
    period: "gratuit",
    description: "Pour commencer à explorer votre complicité à deux en toute simplicité.",
    features: [
      "Journal d'amour de base",
      "1 question de couple par jour",
      "Planificateur de dates limité",
      "Espace 100% sécurisé",
      "Support communautaire"
    ],
    highlighted: false,
    badge: "Gratuit"
  },
  {
    name: "LoveFlow Premium",
    price: "7.99€",
    period: "par mois pour le couple",
    description: "L'expérience illimitée pour les couples qui veulent nourrir une flamme éternelle.",
    features: [
      "Questions intimes et défis illimités",
      "Album photo souvenirs infini",
      "Idées de rendez-vous exclusives & personnalisées",
      "Suivi d'humeur & bien-être partagé",
      "Boîte à surprises & petits mots doux",
      "Support prioritaire 24/7"
    ],
    highlighted: true,
    badge: "Le plus populaire"
  },
  {
    name: "Éternité VIP",
    price: "69.99€",
    period: "par an",
    description: "Pour les couples engagés qui souhaitent un accès complet à vie avec avantages exclusifs.",
    features: [
      "Tous les avantages Premium inclus",
      "Économie de 25% sur l'année",
      "Cadeaux et surprises partenaires exclusifs",
      "Accès anticipé aux nouvelles fonctionnalités",
      "Livre photo souvenir imprimé offert chaque année"
    ],
    highlighted: false,
    badge: "Meilleure Valeur"
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-28 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-600/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-300 text-xs font-semibold uppercase tracking-wider">
            Tarifs Transparents
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Investissez dans votre <span className="bg-gradient-to-r from-pink-400 via-rose-300 to-purple-400 bg-clip-text text-transparent">bonheur à deux</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Un abonnement unique couvre les deux partenaires. Sans engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`rounded-3xl p-8 flex flex-col justify-between relative transition-all duration-300 ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-pink-950/80 via-slate-900 to-slate-950 border-2 border-pink-500/50 shadow-2xl shadow-pink-600/20 lg:-translate-y-4'
                  : 'glass-panel border border-pink-500/20'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-pink-600 to-rose-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                  {plan.badge}
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                    {!plan.highlighted && (
                      <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 font-medium">
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-2">{plan.description}</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white">{plan.price}</span>
                  <span className="text-slate-400 text-sm">{plan.period}</span>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-800">
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3 text-sm text-slate-300">
                      <div className="w-5 h-5 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-400 shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-slate-800">
                <a
                  href={APP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-sm shadow-lg transition-all duration-300 ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 text-white shadow-pink-600/40 hover:scale-[1.02]'
                      : 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-700'
                  }`}
                >
                  <span>Accéder à LoveFlow</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
