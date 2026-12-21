'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Heart, Calendar, MessageCircle, Sparkles, Shield, Gift, Smile } from 'lucide-react';

const features = [
  {
    icon: Calendar,
    title: "Planificateur de Rendez-vous Magiques",
    description: "Trouvez des idées de dates originales, organisez vos surprises et créez des souvenirs inoubliables à deux.",
    color: "from-pink-500/25 to-rose-500/25",
    borderColor: "border-pink-500/30",
    iconColor: "text-pink-400"
  },
  {
    icon: MessageCircle,
    title: "Questions & Connexion Profonde",
    description: "Des questions quotidiennes stimulantes pour briser la routine, mieux se comprendre et raviver la complicité intellectuelle.",
    color: "from-rose-500/25 to-purple-500/25",
    borderColor: "border-rose-500/30",
    iconColor: "text-rose-400"
  },
  {
    icon: Sparkles,
    title: "Journal des Souvenirs & Jalons",
    description: "Consignez vos moments forts, vos photos de voyage, vos anniversaires et revivez votre histoire d'amour en un clin d'œil.",
    color: "from-purple-500/25 to-indigo-500/25",
    borderColor: "border-purple-500/30",
    iconColor: "text-purple-400"
  },
  {
    icon: Gift,
    title: "Boîte à Surprises & Intentions",
    description: "Envoyez des petits mots doux, des bons pour des massages ou des attentions délicates directement dans l'application.",
    color: "from-amber-500/25 to-pink-500/25",
    borderColor: "border-amber-500/30",
    iconColor: "text-amber-400"
  },
  {
    icon: Shield,
    title: "Espace 100% Privé & Sécurisé",
    description: "Vos conversations, vos photos et vos secrets de couple restent strictement confidentiels et protégés par un chiffrement avancé.",
    color: "from-emerald-500/25 to-teal-500/25",
    borderColor: "border-emerald-500/30",
    iconColor: "text-emerald-400"
  },
  {
    icon: Smile,
    title: "Suivi d'Humeur & Bien-être",
    description: "Prenez soin de l'autre en suivant le baromètre émotionnel de votre partenaire pour offrir le soutien idéal au bon moment.",
    color: "from-pink-500/25 to-purple-500/25",
    borderColor: "border-pink-500/30",
    iconColor: "text-pink-400"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-28 relative">
      <div className="absolute inset-0 bg-slate-950/60 pointer-events-none -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-300 text-xs font-semibold uppercase tracking-wider">
              Fonctionnalités Exclusives
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Tout ce dont vous avez besoin pour <span className="bg-gradient-to-r from-pink-400 via-rose-300 to-purple-400 bg-clip-text text-transparent">cultiver l&apos;amour</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-300"
          >
            Une suite d&apos;outils relationnels déliclicats et puissants pour transformer votre quotidien en une belle aventure amoureuse.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`glass-panel rounded-3xl p-8 border ${feature.borderColor} relative group overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300`}
              >
                {/* Subtle Gradient Glow on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                <div className="relative z-10 space-y-4">
                  <div className={`w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center ${feature.iconColor} shadow-inner group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7" />
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-pink-200 transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
