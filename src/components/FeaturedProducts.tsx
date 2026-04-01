'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const products = [
  {
    id: "morning-hustle",
    name: "Morning Hustle",
    tagline: "Bold. Ritual. Unstoppable.",
    description: "A dark roast with notes of Venezuelan chocolate and roasted hazelnuts. Designed for the early starters.",
    price: "₹499",
    image: "/image/WhatsApp Image 2026-03-30 at 11.12.09 PM.jpeg",
    roast: "Dark",
    badge: "Best Seller",
    origin: "Brazil"
  },
  {
    id: "slow-sunday",
    name: "Slow Sunday",
    tagline: "Floral. Bright. Serenity.",
    description: "A medium-light roast featuring Ethiopian Heirloom beans. Perfect for mornings that have no deadline.",
    price: "₹399",
    image: "/image/WhatsApp Image 2026-03-30 at 11.12.09 PM (1).jpeg",
    roast: "Medium",
    badge: "Trending",
    origin: "Ethiopia"
  },
  {
    id: "midnight-dark",
    name: "Midnight Dark",
    tagline: "Intense. Deep. Mystique.",
    description: "Our darkest roast. Smoky, full-bodied, and deeply satisfying. For those who embrace the night.",
    price: "₹599",
    image: "/image/WhatsApp Image 2026-03-30 at 11.12.11 PM.jpeg",
    roast: "Dark",
    badge: "Limited Release",
    origin: "Colombia"
  }
]

const FeaturedProducts = () => {
  return (
    <section className="bg-obsidian py-20 md:py-32 overflow-hidden border-t border-gold-accent/5">
      <div className="container-custom px-6">
        <div className="flex flex-col gap-20 md:gap-28">

          {/* Section Header */}
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 pb-12 border-b border-gold-accent/10">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-5">
                <div className="gold-line" />
                <span className="section-label">Selection</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-serif italic text-warm-beige leading-none">
                Signature Roasts.
              </h2>
            </div>

            <Link href="/shop" className="group flex items-center gap-3 mb-2">
              <span className="text-[10px] font-semibold tracking-[0.35em] uppercase text-warm-beige/40 group-hover:text-gold-accent transition-colors duration-500">
                Explore All
              </span>
              <div className="w-8 h-8 rounded-full border border-warm-beige/10 flex items-center justify-center group-hover:border-gold-accent group-hover:bg-gold-accent transition-all duration-500">
                <ArrowRight size={12} className="text-warm-beige/40 group-hover:text-rich-black transition-colors duration-500 group-hover:translate-x-0.5" />
              </div>
            </Link>
          </div>

          {/* Product Items */}
          <div className="flex flex-col gap-24 md:gap-40">
            {products.map((product, i) => (
              <ProductItem key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const ProductItem = ({ product, index }: { product: any, index: number }) => {
  const isEven = index % 2 === 0
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"])
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"])

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-20 items-center`}
    >
      {/* Image */}
      <div className={`md:col-span-6 relative ${isEven ? 'md:order-1' : 'md:order-2'}`}>
        <Link
          href={`/product/${product.id}`}
          className="block overflow-hidden relative rounded-3xl group gold-border bg-coffee-brown/30"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute top-7 left-7 z-20"
          >
            <span className="section-label bg-gold-accent text-rich-black px-4 py-2 rounded-full font-bold tracking-widest">
              {product.badge}
            </span>
          </motion.div>

          {/* Origin tag */}
          <div className="absolute top-7 right-7 z-20">
            <span className="section-label bg-obsidian/70 backdrop-blur-md text-warm-beige/70 px-4 py-2 rounded-full border border-gold-accent/15">
              {product.origin}
            </span>
          </div>

          <motion.div style={{ y: imgY }} className="aspect-[4/5] w-full">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105 brightness-80 group-hover:brightness-90"
            />
          </motion.div>

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-1000" />
        </Link>

        {/* Ambient glow */}
        <div className={`absolute -bottom-12 ${isEven ? '-right-12' : '-left-12'} w-48 h-48 rounded-full blur-[80px] bg-gold-accent/8 -z-10`} />
      </div>

      {/* Content */}
      <div className={`md:col-span-6 flex flex-col gap-8 ${isEven ? 'md:order-2' : 'md:order-1 md:items-end md:text-right'}`}>
        <motion.div style={{ y }} className="flex flex-col gap-8">

          {/* Meta tags */}
          <div className={`flex items-center gap-4 ${!isEven ? 'md:justify-end' : ''}`}>
            <span className="section-label opacity-60">{product.roast} Roast</span>
            <div className="w-5 h-[1px] bg-gold-accent/30" />
            <span className="section-label opacity-60">Origin Verified</span>
          </div>

          {/* Product name */}
          <div className="flex flex-col gap-2">
            <h3 className="text-5xl md:text-6xl font-serif italic text-warm-beige leading-none">
              {product.name}
            </h3>
            <p className="text-gold-accent/80 text-lg font-serif italic">{product.tagline}</p>
          </div>

          {/* Description */}
          <p className="text-warm-beige/40 text-base leading-relaxed max-w-sm font-light">
            {product.description}
          </p>

          {/* Price + CTA */}
          <div className={`flex items-center gap-8 pt-2 ${!isEven ? 'md:justify-end' : ''}`}>
            <span className="text-4xl font-serif italic text-warm-beige">{product.price}</span>
            <Link href={`/product/${product.id}`} className="premium-button">
              Purchase Ritual
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export { FeaturedProducts }
