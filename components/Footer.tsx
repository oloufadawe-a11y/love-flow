'use client';

import React from 'react';
import { Heart, ExternalLink, ShieldCheck } from 'lucide-react';

const APP_LINK = "https://ais-pre-262ybkfh7guwar3vpvut6g-408128314000.europe-west2.run.app/?status=approved&source=flutterwave";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-20 pb-12 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-pink-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-600 via-rose-500 to-purple-600 p-0.5 shadow-lg shadow-pink-500/30">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                  <Heart className="w-5 h-5 text-pink-400 fill-pink-500/20" />
                </div>
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-white">
                  LoveFlow<span className="text-pink-500">.</span>
                </span>
                <span className="block text-[10px] tracking-widest text-pink-400 font-semibold uppercase">
                  Couple & Complicité
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              L&apos;application haut de gamme dédiée aux couples pour nourrir l&apos;amour, planifier des moments magiques et grandir ensemble.
            </p>

            <div className="pt-2">
              <a
                href={APP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 text-white font-semibold text-xs shadow-lg shadow-pink-600/30 hover:scale-105 transition-all"
              >
                <span>Accéder à LoveFlow</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="#features" className="hover:text-white transition-colors">Fonctionnalités</a></li>
              <li><a href="#showcase" className="hover:text-white transition-colors">Expérience Interactive</a></li>
              <li><a href="#connection" className="hover:text-white transition-colors">Intimité & Sécurité</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Tarifs</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Témoignages</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Confidentialité</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Vos données amoureuses sont protégées par un chiffrement de pointe et ne sont jamais partagées.
            </p>
            <div className="flex items-center gap-3 text-xs text-pink-400 font-semibold pt-2">
              <ShieldCheck className="w-5 h-5" />
              <span>Sanctuaire 100% Privé & Sécurisé</span>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} LoveFlow. Tous droits réservés.</p>
          <p className="flex items-center gap-1 mt-2 sm:mt-0">
            Créé avec amour pour les couples d&apos;exception ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}
