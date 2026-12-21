import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import InteractiveShowcase from '@/components/InteractiveShowcase';
import Security from '@/components/Security';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <InteractiveShowcase />
      <Security />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}
