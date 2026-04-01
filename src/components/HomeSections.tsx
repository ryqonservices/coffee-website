'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const HeroSection = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "45%"])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.18])
  const imgBrightness = useTransform(scrollYProgress, [0, 1], [0.75, 0.4])

  return (
    <section
      ref={containerRef}
      className="relative h-[110vh] w-full flex items-center justify-center overflow-hidden bg-obsidian"
    >
      {/* Parallax Image */}
      <motion.div
        style={{ scale, opacity: imgBrightness }}
        className="absolute inset-0 w-full h-full"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/10 to-obsidian/90 z-10" />
        <img
          src="/image/fresh-coffee-steams-wooden-table-close-up-generative-ai.jpg"
          className="w-full h-full object-cover"
          alt="Coffee Ritual"
        />
      </motion.div>

      {/* Gold ambient orbs */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="glow-orb w-[700px] h-[700px] top-[-200px] left-[-150px] opacity-50" />
        <div className="glow-orb w-[500px] h-[500px] bottom-[-100px] right-[-100px] opacity-30" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 w-full px-6 flex flex-col items-center" style={{ perspective: "1200px" }}>
        <motion.div style={{ y, opacity }} className="text-center flex flex-col items-center gap-10">

          {/* Eyebrow label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-6"
          >
            <div className="gold-line" />
            <span className="section-label opacity-80">The Art Of The Ritual</span>
            <div className="gold-line" />
          </motion.div>

          {/* Main Title */}
          <div className="relative">
            <motion.h1
              initial={{ opacity: 0, y: 80, rotateX: -25 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-[5rem] md:text-[11rem] font-serif font-light italic text-warm-beige tracking-[-0.04em] leading-[0.88] relative z-10"
              style={{ textShadow: "0 0 120px rgba(201,152,42,0.15)" }}
            >
              BREW<span className="text-gold-accent">ORA</span>
            </motion.h1>

            {/* Reflection */}
            <motion.h1
              style={{ scaleY: -0.35, opacity: 0.08, y: -40 }}
              className="text-[5rem] md:text-[11rem] font-serif font-light italic text-warm-beige tracking-[-0.04em] leading-[0.88] absolute top-full left-0 w-full pointer-events-none select-none blur-[2px]"
            >
              BREWORA
            </motion.h1>
          </div>

          {/* Sub label */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.7 }}
            className="text-warm-beige/50 text-sm md:text-base tracking-[0.25em] uppercase font-light max-w-xs md:max-w-sm text-center leading-relaxed"
          >
            High-altitude estates · Micro-batch roasted · Delivered fresh
          </motion.p>

          {/* Stat bar */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 1 }}
            className="glass-dark flex flex-col md:flex-row items-center gap-0 md:gap-0 rounded-2xl overflow-hidden mt-4"
          >
            {[
              { label: "Origin", value: "High Altitude" },
              { label: "Roast", value: "Micro-Batch" },
              { label: "Delivery", value: "48 Hr Fresh" },
            ].map((stat, i) => (
              <div key={i} className="flex items-center">
                <div className="px-8 py-5 text-center flex flex-col gap-1">
                  <span className="text-[9px] uppercase tracking-[0.5em] text-gold-accent/70 font-semibold">{stat.label}</span>
                  <span className="text-sm font-serif italic text-warm-beige/90">{stat.value}</span>
                </div>
                {i < 2 && <div className="w-[1px] h-10 bg-gold-accent/15 hidden md:block" />}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
      >
        <div className="w-[1px] h-14 bg-gradient-to-b from-gold-accent/60 to-transparent" />
        <span className="text-[8px] uppercase tracking-[0.6em] text-warm-beige/30 font-semibold">Scroll</span>
      </motion.div>
    </section>
  )
}

const ImageCardGallery = () => {
  const cards = [
    {
      title: "The Perfect Pour",
      subtitle: "Artisan Craftsmanship",
      img: "/image/cup-coffee-dry-cinnamon-with-coffee-beans-background-top-view.jpg",
      desc: "Every cup is a canvas for our baristas' artistry. Precision in every drop."
    },
    {
      title: "Bean To Cup",
      subtitle: "Zero-Loss Freshness",
      img: "/image/delicious-coffee-beans-cup.jpg",
      desc: "Our unique supply chain ensures that the aroma stays locked within the beans until they reach your home."
    }
  ]

  return (
    <section className="bg-obsidian py-24 md:py-40 px-6 border-t border-gold-accent/5">
      <div className="container-custom">
        <div className="flex flex-col gap-10 mb-32 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-5"
          >
            <div className="gold-line" />
            <span className="section-label">Visual Stories</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-warm-beige leading-snug"
          >
            Crafting Immersive<br />Coffee Rituals.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: i * 0.15 }}
              className="flex flex-col gap-8 group premium-card cursor-pointer"
            >
              <div className="relative aspect-square md:aspect-[4/3] overflow-hidden rounded-3xl image-vignette gold-border">
                <img
                  src={card.img}
                  className="w-full h-full object-cover transition-transform duration-[2.5s] ease-out group-hover:scale-110"
                  alt={card.title}
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 z-10" />

                {/* Badge */}
                <div className="absolute top-7 left-7 z-20">
                  <span className="section-label bg-obsidian/70 backdrop-blur-md px-4 py-2 rounded-full border border-gold-accent/20">
                    {card.subtitle}
                  </span>
                </div>

                {/* Hover Info */}
                <div className="absolute bottom-8 left-8 right-8 z-20 flex flex-col gap-3 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                  <p className="text-warm-beige/90 text-sm leading-relaxed">{card.desc}</p>
                </div>
              </div>

              <div className="flex justify-between items-center px-1">
                <div className="flex flex-col gap-1">
                  <span className="section-label opacity-50">0{i + 1}</span>
                  <h3 className="text-2xl font-serif italic text-warm-beige">{card.title}</h3>
                </div>
                <div className="w-8 h-8 rounded-full border border-gold-accent/30 flex items-center justify-center group-hover:bg-gold-accent group-hover:border-transparent transition-all duration-700">
                  <span className="text-gold-accent group-hover:text-rich-black text-xs transition-colors duration-700">→</span>
                </div>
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
    { title: "Direct Sourced", desc: "Sourced directly from growers to ensure fair value and unparalleled quality control.", num: "01" },
    { title: "Small Batch", desc: "Roasted in micro-batches to preserve the volatile aromatic compounds of each bean.", num: "02" },
    { title: "Eco Conscious", desc: "100% compostable packaging and circular supply chain practices.", num: "03" }
  ]

  return (
    <section className="bg-coffee-brown py-32 md:py-48 px-6 overflow-hidden relative">
      {/* Ambient glow */}
      <div className="glow-orb w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gold-accent/10 rounded-2xl overflow-hidden border border-gold-accent/10">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col gap-8 p-12 md:p-16 bg-coffee-brown hover:bg-muted-brown transition-colors duration-700 relative overflow-hidden"
            >
              {/* Number */}
              <span className="text-6xl md:text-8xl font-serif italic text-gold-accent/20 group-hover:text-gold-accent/40 transition-colors duration-700 leading-none select-none">
                {v.num}
              </span>
              <div className="flex flex-col gap-4 mt-4">
                <h3 className="text-3xl md:text-4xl font-serif italic text-warm-beige leading-none">{v.title}</h3>
                <p className="text-warm-beige/40 text-base leading-relaxed group-hover:text-warm-beige/60 transition-colors duration-700">{v.desc}</p>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-gold-accent to-amber-glow group-hover:w-full transition-all duration-1000" />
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

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"])

  return (
    <section
      ref={containerRef}
      className="bg-obsidian py-24 md:py-48 relative overflow-hidden border-t border-gold-accent/5"
    >
      {/* Watermark */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 pointer-events-none opacity-[0.025] select-none overflow-hidden">
        <h2 className="text-[22rem] font-serif italic whitespace-nowrap leading-none text-warm-beige tracking-tighter">
          RITUAL
        </h2>
      </div>

      <div className="container-custom relative z-10 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 items-center">
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-12"
          >
            <div className="flex items-center gap-5">
              <div className="gold-line" />
              <span className="section-label">Our Philosophy</span>
            </div>

            <div className="flex flex-col gap-3">
              {["More than a habit.", "A daily ritual.", "A timeless Craft."].map((line, i) => (
                <RevealLine key={i} text={line} index={i} />
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="text-warm-beige/45 text-lg leading-relaxed max-w-md font-light"
            >
              We believe coffee is the heartbeat of a focused mind. Every bean is selected with intention, every roast is a testament to patience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1 }}
            >
              <button className="premium-button">
                Discover The Story
                <span className="text-base leading-none">→</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Image Column */}
          <div className="relative group">
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                style={{ y }}
                className="relative w-full aspect-[4/5] overflow-hidden rounded-3xl gold-border"
              >
                <img
                  src="/image/delicious-coffee-beans-cup.jpg"
                  alt="Coffee plantation"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1500 ease-out brightness-90"
                />
                {/* Inset highlight */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
              </motion.div>
            </motion.div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1 }}
              className="absolute -bottom-10 -left-10 glass-dark rounded-2xl p-7 flex flex-col gap-2"
            >
              <span className="text-4xl font-serif italic text-gold-accent">30%</span>
              <span className="text-xs text-warm-beige/50 uppercase tracking-widest font-medium">Above Fair<br />Trade Price</span>
            </motion.div>

            {/* Ambient glow behind image */}
            <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-gold-accent/10 -z-10 rounded-full blur-[80px]" />
          </div>
        </div>
      </div>
    </section>
  )
}

const RevealLine = ({ text, index }: { text: string, index: number }) => {
  return (
    <div className="text-reveal">
      <motion.h2
        initial={{ y: "105%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="text-5xl md:text-7xl font-serif italic text-warm-beige leading-[1.08]"
      >
        {text}
      </motion.h2>
    </div>
  )
}

export { HeroSection, PhilosophySection, BrandValues, ImageCardGallery }
