'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Comment accéder à l'application LoveFlow ?",
    answer: "Vous pouvez accéder instantanément à l'application en cliquant sur n'importe quel bouton 'Accéder à LoveFlow' sur cette page. Vous serez connecté directement à votre espace de couple."
  },
  {
    question: "Est-ce que l'abonnement couvre les deux partenaires ?",
    answer: "Oui ! Un seul abonnement Premium ou VIP couvre les deux comptes et relie vos deux profils dans un espace commun synchronisé en temps réel."
  },
  {
    question: "Mes données et photos sont-elles vraiment privées ?",
    answer: "Absolument. LoveFlow utilise un chiffrement de pointe et garantit une confidentialité totale. Vos souvenirs et messages ne sont jamais partagés."
  },
  {
    question: "Puis-je utiliser LoveFlow à distance ?",
    answer: "Oui, LoveFlow est idéal pour les couples vivant à distance grâce aux questions quotidiennes, aux notes douces et aux idées de rendez-vous virtuels ou synchronisés."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-28 relative">
      <div className="absolute inset-0 bg-slate-950/40 pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        <div className="text-center space-y-4 mb-16">
          <span className="px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-300 text-xs font-semibold uppercase tracking-wider">
            Foire Aux Questions
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Tout ce que vous devez <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">savoir</span>
          </h2>
          <p className="text-slate-300 text-base">
            Réponses aux questions les plus fréquentes sur l&apos;utilisation de LoveFlow.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="glass-panel rounded-2xl border border-pink-500/20 overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-6 text-left font-bold text-white text-base sm:text-lg hover:text-pink-300 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-pink-400 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
