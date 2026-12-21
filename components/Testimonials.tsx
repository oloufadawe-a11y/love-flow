'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "LoveFlow a complètement transformé notre routine. Les questions quotidiennes nous permettent de nous découvrir un peu plus chaque jour, c'est magique !",
    author: "Chloé & Thomas",
    role: "En couple depuis 4 ans",
    rating: 5,
    image: "https://picsum.photos/seed/chloe/100/100"
  },
  {
    quote: "Le planificateur de rendez-vous nous aide à programmer des soirées inoubliables sans stress. Une application indispensable pour tout couple moderne.",
    author: "Sarah & Mehdi",
    role: "Mariés depuis 2 ans",
    rating: 5,
    image: "https://picsum.photos/seed/sarah/100/100"
  },
  {
    quote: "Un design d'une élégance absolue et une intimité parfaitement respectée. Nous adorons consigner nos souvenirs de voyage dans LoveFlow.",
    author: "Élodie & Lucas",
    role: "En couple depuis 6 ans",
    rating: 5,
    image: "https://picsum.photos/seed/elodie/100/100"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-28 relative">
      <div className="absolute inset-0 bg-slate-950/60 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-300 text-xs font-semibold uppercase tracking-wider">
            Témoignages de Couples
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Ils adorent <span className="bg-gradient-to-r from-pink-400 via-rose-300 to-purple-400 bg-clip-text text-transparent">LoveFlow</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Découvrez comment des milliers de couples renforcent leur complicité au quotidien grâce à notre application.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-panel rounded-3xl p-8 border border-pink-500/20 flex flex-col justify-between shadow-xl relative group"
            >
              <div className="space-y-6">
                <Quote className="w-10 h-10 text-pink-500/40" />
                <p className="text-slate-300 text-sm leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-sm">{t.author}</h4>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
