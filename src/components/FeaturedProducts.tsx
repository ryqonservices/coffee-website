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
    badge: "Best Seller"
  },
  {
    id: "slow-sunday",
    name: "Slow Sunday",
    tagline: "Floral. Bright. Serenity.",
    description: "A medium-light roast featuring Ethiopian Heirloom beans. Perfect for mornings that have no deadline.",
    price: "₹399",
    image: "/image/WhatsApp Image 2026-03-30 at 11.12.09 PM (1).jpeg",
    roast: "Medium",
    badge: "Trending"
  },
  {
    id: "midnight-dark",
    name: "Midnight Dark",
    tagline: "Intense. Deep. Mystique.",
    description: "Our darkest roast. Smoky, full-bodied, and deeply satisfying. For those who embrace the night.",
    price: "₹599",
    image: "/image/WhatsApp Image 2026-03-30 at 11.12.11 PM.jpeg",
    roast: "Dark",
    badge: "Limited Release"
  }
]

const FeaturedProducts = () => {
  return (
    <section className="bg-[#FDFBF7] py-16 md:py-32 overflow-hidden border-t border-coffee-brown/5">
      <div className="container-custom px-6">
        <div className="flex flex-col gap-24">
          <div className="flex flex-col md:flex-row justify-between items-end gap-16 border-b border-coffee-brown/10 pb-16">
            <div className="flex flex-col gap-6 max-w-2xl">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="text-gold-accent font-bold tracking-[0.4em] uppercase text-xs"
              >
                  Selection
              </motion.span>
              <h2 className="text-7xl md:text-9xl font-serif italic text-coffee-brown">Signature Roasts.</h2>
            </div>
            
            <Link href="/shop" className="group flex items-center gap-4 text-xs font-bold tracking-[0.2em] uppercase border-b border-coffee-brown/20 pb-2 hover:border-gold-accent transition-colors duration-500 mb-4">
                Explore All <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform duration-500" />
            </Link>
          </div>
          
          <div className="flex flex-col gap-32 md:gap-48">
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

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"])
  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])

  return (
    <div 
      ref={ref}
      className={`grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 items-center max-w-5xl mx-auto`}
    >
      {/* Image Area */}
      <div className={`md:col-span-6 relative ${isEven ? 'md:order-1' : 'md:order-2'}`}>
        <Link href={`/product/${product.id}`} className="block overflow-hidden shadow-2xl relative rounded-[40px] group bg-warm-beige/50 border border-coffee-brown/5">
           {/* D2C Badge */}
           <motion.div 
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             className="absolute top-8 left-8 z-30 bg-gold-accent px-4 py-2 font-bold text-[9px] uppercase tracking-widest text-[#FDFBF7] shadow-xl rounded-full"
           >
             {product.badge}
           </motion.div>

           <motion.div 
             style={{ y: imgY }}
             className="aspect-[4/5] w-full"
           >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-105" 
              />
           </motion.div>
           <div className="absolute inset-0 bg-rich-black/5 group-hover:bg-transparent transition-colors duration-[1.5s]" />
        </Link>
        <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gold-accent/10 -z-10 rounded-full blur-2xl" />
      </div>

      {/* Content Area */}
      <div className={`md:col-span-6 flex flex-col gap-8 ${isEven ? 'md:order-2' : 'md:order-1'} ${!isEven ? 'md:items-end md:text-right' : ''}`}>
        <motion.div
           style={{ y }}
           className="flex flex-col gap-8"
        >
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 text-gold-accent font-bold text-[10px] tracking-widest uppercase">
                    <span>{product.roast} Roast</span>
                    <div className="w-8 h-[1px] bg-gold-accent/30" />
                    <span>Origin Verified</span>
                </div>
                <h3 className="text-5xl md:text-7xl font-serif italic text-coffee-brown leading-none">{product.name}</h3>
                <p className="text-gold-accent text-xl font-serif italic tracking-wide">{product.tagline}</p>
            </div>
            
            <p className="text-coffee-brown/60 text-lg leading-relaxed max-w-sm italic font-medium">
                {product.description}
            </p>

            <div className="flex items-center gap-10">
                <span className="text-4xl font-serif italic text-coffee-brown">{product.price}</span>
                <Link 
                  href={`/product/${product.id}`}
                  className="bg-coffee-brown text-warm-beige px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-gold-accent transition-colors duration-500 shadow-xl"
                >
                  Purchase Ritual
                </Link>
            </div>
        </motion.div>
      </div>
    </div>
  )
}

export { FeaturedProducts }
