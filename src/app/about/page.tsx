'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, MoveRight } from 'lucide-react'

const chapters = [
  {
    number: "01",
    label: "Origin",
    title: "Reclaiming the morning.",
    desc: "We believe the first 15 minutes of your day set the tone for everything that follows. Coffee shouldn't just be a habit — it should be a grounding ritual. Brewora was built for those who refuse to rush.",
    img: "/image/WhatsApp Image 2026-03-30 at 11.42.51 PM.jpeg",
  },
  {
    number: "02",
    label: "Craft",
    title: "Meticulous sourcing.",
    desc: "Our beans travel from ethical farms — where soil health and labor dignity are non-negotiable — to our roastery. We roast in small batches, capturing delicate terpene profiles before they fade.",
    img: "/image/WhatsApp Image 2026-03-30 at 11.12.10 PM.jpeg",
  },
  {
    number: "03",
    label: "Collection",
    title: "Depth in every drop.",
    desc: "From the smoky boldness of a double-dark to the wine-like delicacy of an Ethiopian light roast — every blend in our collection is chosen for its story, its terroir, and its ritual potential.",
    img: "/image/WhatsApp Image 2026-03-30 at 11.42.52 PM.jpeg",
  },
]

const stats = [
  { value: "48h", label: "Farm to Roastery" },
  { value: "6+", label: "Origin Countries" },
  { value: "100%", label: "Ethical Sourcing" },
  { value: "3 yr", label: "Roasting Legacy" },
]

export default function AboutPage() {
  return (
    <div className="bg-obsidian min-h-screen">
      
      {/* ── REFINED EDITORIAL HERO ── */}
      <section className="pt-48 md:pt-64 pb-32 px-6 md:px-12 lg:px-24">
        <div className="max-w-[1400px] mx-auto border-l border-gold-accent/40 pl-8 md:pl-16 relative">
          <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ duration: 1 }}
            className="absolute left-[-1px] top-0 bottom-0 w-[2px] bg-gold-accent origin-top"
          />

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex items-center gap-6 mb-12"
          >
            <span className="text-[10px] md:text-xs tracking-[0.4em] font-medium uppercase text-gold-accent">Our Story</span>
            <div className="w-16 h-px bg-warm-beige/20" />
            <span className="text-[10px] md:text-xs tracking-[0.4em] font-medium uppercase text-warm-beige/40">Est. 2023</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-[7rem] font-serif italic text-warm-beige leading-[1.05] tracking-tight max-w-5xl"
          >
            An act of resistance against the <span className="text-gold-accent">rushed</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-12 text-warm-beige/50 text-lg md:text-2xl font-serif italic leading-relaxed max-w-2xl"
          >
            We are not just a coffee brand. We believe the first 15 minutes of your morning set the tone for everything that follows.
          </motion.p>
        </div>
      </section>

      {/* ── ARCHITECTURAL STATS ── */}
      <section className="px-6 md:px-12 lg:px-24 pb-32">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 border-y border-warm-beige/10">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className={`py-12 md:py-16 flex flex-col items-center justify-center gap-4 ${
                  i % 2 !== 0 ? 'border-l border-warm-beige/5 md:border-none' : ''
                } ${
                  i !== 0 ? 'md:border-l md:border-warm-beige/5' : ''
                }`}
              >
                <span className="text-3xl md:text-5xl font-serif text-warm-beige">{stat.value}</span>
                <span className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-bold text-gold-accent/70">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STAGGERED EDITORIAL CHAPTERS ── */}
      <section className="px-6 md:px-12 lg:px-24 pb-48">
        <div className="max-w-[1400px] mx-auto flex flex-col gap-32 md:gap-48">
          {chapters.map((chapter, i) => {
            const isLeft = i % 2 === 0
            
            return (
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                key={i}
                className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-0 items-center"
              >
                {/* Image */}
                <div className={`col-span-1 md:col-span-5 relative aspect-[3/4] overflow-hidden ${isLeft ? 'md:col-start-1 md:order-1' : 'md:col-start-8 md:order-2'}`}>
                  <div className="absolute inset-x-0 bottom-0 top-0 border border-warm-beige/10 rounded-t-full scale-[0.95]" />
                  <img
                    src={chapter.img}
                    alt={chapter.title}
                    className="w-full h-full object-cover rounded-t-[10rem] rounded-b-lg contrast-125 brightness-75 transition-transform duration-[2s] hover:scale-105"
                  />
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 text-[9px] font-bold uppercase tracking-[0.5em] text-white mix-blend-overlay">
                    {chapter.number}
                  </div>
                </div>

                {/* Text Block */}
                <div className={`col-span-1 md:col-span-5 flex flex-col gap-8 ${isLeft ? 'md:col-start-7 md:order-2' : 'md:col-start-2 md:order-1'}`}>
                  <div className="flex items-center gap-4">
                    <span className="w-8 h-px bg-gold-accent" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-gold-accent">{chapter.label}</span>
                  </div>

                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-warm-beige leading-tight">
                    {chapter.title}
                  </h2>

                  <p className="text-warm-beige/60 text-lg leading-relaxed max-w-md">
                    {chapter.desc}
                  </p>
                  
                  <div className="pt-6">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-warm-beige/30 flex items-center gap-4 cursor-pointer hover:text-gold-accent transition-colors duration-300 w-fit">
                      Read The Process <MoveRight size={14} />
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* ── PREMIUM INVITATION ROW ── */}
      <section className="px-6 md:px-12 lg:px-24 pb-48">
        <div className="max-w-[1400px] mx-auto border-t border-b border-warm-beige/10 py-24 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex flex-col gap-4 text-center md:text-left">
            <span className="text-[10px] tracking-[0.4em] font-medium uppercase text-gold-accent">The Invitation</span>
            <h2 className="text-4xl md:text-6xl font-serif italic text-warm-beige leading-none">
              Your ritual awaits.
            </h2>
          </div>
          
          <div className="flex items-center gap-6">
            <Link href="/shop">
              <button className="premium-button flex items-center gap-4 group">
                Begin The Ritual
                <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-500" />
              </button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
