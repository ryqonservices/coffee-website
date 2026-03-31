'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { HeroSection, PhilosophySection, BrandValues, ImageCardGallery } from "@/components/HomeSections";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { HowItWorks, ExperienceSection, Testimonials, PressBar, FAQ } from "@/components/ExtraSections";

const FinalCTA = () => {
  return (
    <section className="bg-coffee-brown py-48 md:py-64 text-center px-6 overflow-hidden relative">
      <div className="container-custom relative z-10 flex flex-col items-center gap-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6"
        >
          <span className="text-gold-accent font-bold tracking-[0.8em] uppercase text-[10px]">The Invitation</span>
          <h2 className="text-7xl md:text-[10rem] font-serif italic text-warm-beige leading-none tracking-tighter">Your Ritual. <br /> Awaits.</h2>
        </motion.div>
        
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           transition={{ delay: 0.5, duration: 1 }}
        >
          <Link href="/shop">
            <button className="premium-button !bg-warm-beige !text-coffee-brown hover:!bg-gold-accent transition-all duration-700">
              Enter The Boutique
            </button>
          </Link>
        </motion.div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1600px] h-[1600px] border border-gold-accent/5 rounded-full blur-[2px]" />
    </section>
  )
}

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <ImageCardGallery />
      <BrandValues />
      <PressBar />
      <PhilosophySection />
      <FeaturedProducts />
      <HowItWorks />
      <ExperienceSection />
      <FAQ />
      <Testimonials />
      <FinalCTA />
    </div>
  );
}
