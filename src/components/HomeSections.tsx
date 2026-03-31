'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const HeroSection = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 45])
  const brightness = useTransform(scrollYProgress, [0, 1], [0.8, 0.4])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.3])

  return (
    <section
      ref={containerRef}
      style={{ perspective: "1500px" }}
      className="relative h-[120vh] w-full flex items-center justify-center overflow-hidden p-6 bg-rich-black"
    >
      <motion.div
        style={{
          rotateX,
          scale,
          opacity: brightness
        }}
        className="absolute inset-6 w-[calc(100%-3rem)] h-[calc(100%-3rem)] origin-bottom overflow-hidden rounded-[40px]"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-rich-black/60 via-transparent to-rich-black/80 z-10" />
        <img
          src="https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=2670&auto=format&fit=crop"
          className="w-full h-full object-cover"
          alt="Coffee Ritual"
        />
      </motion.div>

      <div className="relative z-20 w-full px-6 flex flex-col items-center">
        <motion.div
          style={{ y, opacity }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateX: 20 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12"
          >
            <span className="text-[10px] md:text-sm font-bold tracking-[0.8em] text-gold-accent uppercase drop-shadow-lg">The Art Of The Ritual</span>
          </motion.div>

          <div className="relative">
            <motion.h1
              initial={{ opacity: 0, y: 100, z: -200, rotateX: -45 }}
              animate={{ opacity: 1, y: 0, z: 0, rotateX: 0 }}
              transition={{ duration: 2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-6xl md:text-[10rem] font-bold text-warm-beige tracking-tighter leading-[0.85] italic mb-16 relative z-10 drop-shadow-2xl"
            >
              BREWORA<span className="text-gold-accent">.</span>
            </motion.h1>

            <motion.h1
              style={{ scaleY: -0.5, opacity: 0.1, y: -50 }}
              className="text-6xl md:text-[10rem] font-bold text-warm-beige tracking-tighter leading-[0.85] italic absolute top-full left-0 w-full pointer-events-none select-none blur-sm"
            >
              BREWORA
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.8 }}
            className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-32 mt-12 bg-rich-black/30 backdrop-blur-md p-8 rounded-[20px]"
          >
            <div className="flex flex-col gap-4 text-center md:text-left">
              <span className="text-gold-accent font-bold text-[8px] tracking-[0.4em] uppercase">Origin</span>
              <p className="max-w-[200px] text-[10px] leading-relaxed text-warm-beige uppercase tracking-[0.2em] font-bold">
                High Altitude <br /> Sustainable Sourcing
              </p>
            </div>
            <div className="w-[1px] h-16 bg-gold-accent/40 hidden md:block" />
            <div className="flex flex-col gap-4 text-center md:text-right">
              <span className="text-gold-accent font-bold text-[8px] tracking-[0.4em] uppercase">Vibe</span>
              <p className="max-w-[200px] text-[10px] leading-relaxed text-warm-beige uppercase tracking-[0.2em] font-bold">
                Soulful Rituals <br /> For Bold Minds
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-6"
      >
        <div className="w-10 h-16 border border-warm-beige/40 rounded-full flex justify-center p-2 backdrop-blur-sm">
          <motion.div
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-gold-accent rounded-full"
          />
        </div>
        <span className="text-[8px] uppercase tracking-[0.6em] text-warm-beige/60 font-bold drop-shadow-md">Discover</span>
      </motion.div>
    </section>
  )
}

const ImageCardGallery = () => {
  const cards = [
    {
      title: "The Perfect Pour",
      subtitle: "Artisan Craftsmanship",
      img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2574&auto=format&fit=crop",
      desc: "Every cup is a canvas for our baristas' artistry. Precision in every drop."
    },
    {
      title: "Bean To Cup",
      subtitle: "Zero-Loss Freshness",
      img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=2670&auto=format&fit=crop",
      desc: "Our unique supply chain ensures that the aroma stays locked within the beans until they reach your home."
    }
  ]

  return (
    <section className="bg-warm-beige py-24 md:py-48 px-6">
      <div className="container-custom">
        <div className="flex flex-col gap-12 mb-24 max-w-2xl">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-gold-accent font-bold tracking-[0.5em] uppercase text-xs"
          >
            Visual Stories
          </motion.span>
          <h2 className="text-6xl md:text-8xl font-serif italic text-coffee-brown leading-tight">Crafting Immersive <br /> Coffee Rituals.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -120 : 120 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              className="flex flex-col gap-10 group"
            >
              <div className="relative aspect-square overflow-hidden shadow-2xl rounded-[40px]">
                <motion.img
                  src={card.img}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s] ease-out group-hover:brightness-105"
                  alt={card.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rich-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

                {/* Hover Info Overlay */}
                <div className="absolute bottom-12 left-12 right-12 z-20 flex flex-col gap-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-1000">
                  <span className="text-gold-accent font-bold text-[8px] tracking-[0.4em] uppercase">{card.subtitle}</span>
                  <p className="text-warm-beige text-xs font-bold leading-relaxed max-w-xs">{card.desc}</p>
                </div>
              </div>

              <div className="flex justify-between items-end">
                <div className="flex flex-col gap-2">
                  <span className="text-gold-accent font-bold text-[8px] tracking-[0.3em] uppercase">Visual {i + 1}</span>
                  <h3 className="text-3xl font-serif italic text-coffee-brown">{card.title}</h3>
                </div>
                <div className="w-12 h-[1px] bg-gold-accent/40 mb-2 group-hover:w-full transition-all duration-1000" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const BrandValues = () => {
  const values = [
    { title: "Direct Sourced", desc: "Sourced directly from growers to ensure fair value and unparalleled quality control." },
    { title: "Small Batch", desc: "Roasted in micro-batches to preserve the volatile aromatic compounds of each bean." },
    { title: "Eco Conscious", desc: "100% compostable packaging and circular supply chain practices." }
  ]

  return (
    <section className="bg-rich-black py-48 px-6">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-32">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -80 : 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-8 group"
            >
              <span className="text-gold-accent font-bold text-5xl md:text-7xl font-serif italic border-b border-gold-accent/20 pb-8 group-hover:border-gold-accent transition-colors duration-700">0{i + 1}</span>
              <div className="flex flex-col gap-4">
                <h3 className="text-3xl text-warm-beige italic leading-none">{v.title}</h3>
                <p className="text-warm-beige/60 text-lg font-medium italic max-w-sm leading-relaxed">{v.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const PhilosophySection = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])

  return (
    <section
      ref={containerRef}
      className="bg-warm-beige py-32 md:py-64 relative overflow-hidden"
    >
      <div className="container-custom relative z-10 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -150 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-12"
          >
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-gold-accent font-bold tracking-[0.3em] uppercase text-xs"
            >
              Our Philosophy
            </motion.span>
            <div className="flex flex-col gap-6">
              {["More than a habit.", "A daily ritual.", "A timeless Craft."].map((line, i) => (
                <RevealLine key={i} text={line} index={i} />
              ))}
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-coffee-brown font-bold max-w-md text-lg italic leading-relaxed"
            >
              We believe coffee is the heartbeat of a focused mind. Every bean is selected with intention, every roast is a testament to patience.
            </motion.p>
          </motion.div>

          <div className="relative group">
            <motion.div
              initial={{ opacity: 0, x: 150 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                style={{ y }}
                className="relative w-full aspect-[4/5] bg-coffee-brown overflow-hidden rounded-[40px]"
              >
                <img
                  src="https://images.unsplash.com/photo-1506370822645-6a5661d1f23f?q=80&w=2574&auto=format"
                  alt="Coffee plantation"
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000 ease-out"
                />
              </motion.div>
            </motion.div>
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-gold-accent/20 -z-10 rounded-full blur-3xl opacity-50" />
          </div>
        </div>
      </div>

      <div className="absolute top-1/2 left-0 -translate-y-1/2 pointer-events-none opacity-[0.03] select-none">
        <h2 className="text-[30rem] font-black italic whitespace-nowrap leading-none text-coffee-brown">RITUAL RITUAL RITUAL</h2>
      </div>
    </section>
  )
}

const RevealLine = ({ text, index }: { text: string, index: number }) => {
  return (
    <div className="text-reveal">
      <motion.h2
        initial={{ y: "100%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="text-5xl md:text-8xl font-serif leading-none italic text-coffee-brown"
      >
        {text}
      </motion.h2>
    </div>
  )
}

export { HeroSection, PhilosophySection, BrandValues, ImageCardGallery }
