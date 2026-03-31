'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const sections = [
  {
    title: "Brewora was born from a singular obsession: to reclaim the morning ritual.",
    desc: "We believe that the first 15 minutes of your day set the tone for everything that follows. Coffee shouldn't just be a habit; it should be a grounding experience.",
    number: "01",
    img: "/image/WhatsApp Image 2026-03-30 at 11.42.51 PM.jpeg"
  },
  {
    title: "Meticulous sourcing. Small batch roasting. Freshness above all.",
    desc: "Our beans are sourced from farmers who prioritize soil health and ethical labor. We roast in micro-batches to ensure that the delicate terpene profiles reach your cup intact.",
    number: "02",
    img: "/image/WhatsApp Image 2026-03-30 at 11.12.10 PM.jpeg"
  },
  {
    title: "A collection for the discerning ritualist.",
    desc: "Whether you seek the bold intensity of a dark roast or the floral complexity of a light roast, our collection is curated to satisfy those who seek depth in every drop.",
    number: "03",
    img: "/image/WhatsApp Image 2026-03-30 at 11.42.52 PM.jpeg"
  }
]

export default function AboutPage() {
  return (
    <div className="bg-warm-beige min-h-screen pt-32 md:pt-48 px-6 overflow-hidden">
      <div className="container-custom">
        <header className="mb-48 border-b border-coffee-brown/5 pb-24">
           <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-gold-accent font-bold tracking-[0.4em] uppercase text-[10px] block mb-8"
           >
              Our Origin
           </motion.span>
           <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-7xl md:text-[15rem] font-serif tracking-tighter leading-[0.8] italic"
           >
              The Modern <br/> Ritualist<span className="text-gold-accent">.</span>
           </motion.h1>
        </header>

        <div className="flex flex-col gap-32 md:gap-64 pb-64">
           {sections.map((section, i) => (
             <AboutSection key={i} section={section} index={i} />
           ))}
        </div>
      </div>
    </div>
  )
}

const AboutSection = ({ section, index }: { section: any, index: number }) => {
    const isEven = index % 2 === 0
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    })

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"])
    const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2])

    return (
        <section ref={ref} className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-32 items-center">
             <div className={`md:col-span-7 relative ${isEven ? 'md:order-1' : 'md:order-2'}`}>
                <motion.div 
                    className="aspect-[16/10] bg-coffee-brown overflow-hidden rounded-sm shadow-sm relative group"
                >
                    <motion.img 
                       style={{ scale: imgScale }}
                       src={section.img} 
                       alt={section.title} 
                       className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-[2s] ease-out" 
                    />
                    <div className="absolute top-12 left-12 text-warm-beige font-serif text-[12rem] opacity-10 leading-none italic select-none">{section.number}</div>
                    <div className="absolute inset-0 bg-rich-black/20 group-hover:bg-transparent transition-colors duration-1000" />
                </motion.div>
                <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gold-accent/5 blur-[100px]" />
             </div>
             
             <div className={`md:col-span-5 flex flex-col gap-10 ${isEven ? 'md:order-2' : 'md:order-1'} ${!isEven ? 'md:items-end md:text-right' : ''}`}>
                <motion.div
                    style={{ y }}
                    className="flex flex-col gap-8"
                >
                    <h2 className="text-4xl md:text-6xl font-serif italic leading-tight text-coffee-brown">
                        {section.title}
                    </h2>
                    <p className="text-muted-brown/60 text-lg leading-relaxed max-w-md italic">
                        {section.desc}
                    </p>
                    <div className="flex flex-col gap-4">
                        <div className={`w-16 h-[1px] bg-gold-accent ${!isEven ? 'md:ml-auto' : ''}`} />
                        <span className="text-[10px] tracking-[0.4em] font-bold uppercase text-gold-accent">Integrity Above All</span>
                    </div>
                </motion.div>
             </div>
        </section>
    )
}
