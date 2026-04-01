'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { ArrowRight, Filter, Plus } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import Link from 'next/link'

const allProducts = [
  {
    id: "morning-hustle",
    name: "Morning Hustle",
    tagline: "Strong. Bold. Ritual.",
    price: "₹499",
    roast: "Dark",
    strength: "5/5",
    image: "/image/WhatsApp Image 2026-03-30 at 11.12.09 PM.jpeg",
  },
  {
    id: "slow-sunday",
    name: "Slow Sunday",
    tagline: "Smooth, balanced, serenity.",
    price: "₹399",
    roast: "Medium",
    strength: "3/5",
    image: "/image/WhatsApp Image 2026-03-30 at 11.12.09 PM (1).jpeg",
  },
  {
    id: "midnight-dark",
    name: "Midnight Dark",
    tagline: "Intense, rich, unapologetic.",
    price: "₹599",
    roast: "Dark",
    strength: "5/5",
    image: "/image/WhatsApp Image 2026-03-30 at 11.12.11 PM.jpeg",
  },
  {
    id: "blossom-berry",
    name: "Blossom Berry",
    tagline: "Bright, fruity, complex.",
    price: "₹449",
    roast: "Light",
    strength: "2/5",
    image: "/image/WhatsApp Image 2026-03-30 at 11.12.10 PM.jpeg",
  },
  {
    id: "ethiopian-yirgacheffe",
    name: "Ethiopian Yirgacheffe",
    tagline: "Floral, citrusy, refined.",
    price: "₹699",
    roast: "Light",
    strength: "3/5",
    image: "/image/WhatsApp Image 2026-03-30 at 11.42.51 PM.jpeg",
  },
  {
    id: "colombian-supremo",
    name: "Colombian Supremo",
    tagline: "Nutty, chocolatey, smooth.",
    price: "₹549",
    roast: "Medium",
    strength: "4/5",
    image: "/image/WhatsApp Image 2026-03-30 at 11.42.52 PM.jpeg",
  }
]

export default function ShopPage() {
  const [filter, setFilter] = useState('All')
  const [sortBy, setSortBy] = useState('default')
  const roasts = ['All', 'Light', 'Medium', 'Dark']
  const { addToCart } = useCart()

  const handleQuickAdd = (e: React.MouseEvent, product: any) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart({
      id: product.id,
      name: product.name,
      price: parseInt(product.price.replace('₹', '')),
      image: product.image,
      roast: product.roast
    })
  }

  const filteredProducts = (filter === 'All'
    ? allProducts
    : allProducts.filter(p => p.roast === filter))
    .sort((a, b) => {
      if (sortBy === 'low') return parseInt(a.price.replace('₹', '')) - parseInt(b.price.replace('₹', ''))
      if (sortBy === 'high') return parseInt(b.price.replace('₹', '')) - parseInt(a.price.replace('₹', ''))
      return 0
    })

  return (
    <div className="bg-obsidian min-h-screen pt-40 md:pt-56">
      <div className="max-w-[1600px] mx-auto px-12 sm:px-16 md:px-32 lg:px-48 xl:px-64">
        <header className="flex flex-col items-center text-center gap-8 mb-20 md:mb-32">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold-accent font-sans tracking-[0.3em] uppercase text-xs font-medium"
          >
            The Collection
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
            className="text-6xl md:text-8xl lg:text-[10rem] font-serif text-warm-beige tracking-tighter leading-none"
          >
            Our Blends
          </motion.h1>

          <div className="w-full flex flex-col md:flex-row justify-between items-center gap-8 border-y border-warm-beige/10 py-6 mt-16">
            <div className="flex items-center gap-8 md:gap-12 overflow-x-auto w-full md:w-auto pb-4 md:pb-0 scrollbar-hide">
              {roasts.map((r) => (
                <button
                  key={r}
                  onClick={() => setFilter(r)}
                  className={`text-xs md:text-sm uppercase tracking-[0.2em] font-medium transition-all duration-500 relative whitespace-nowrap`}
                >
                  <span className={filter === r ? 'text-warm-beige' : 'text-warm-beige/30 hover:text-warm-beige'}>
                    {r}
                  </span>
                  {filter === r && (
                    <motion.div layoutId="filterUnderline" className="absolute -bottom-2 md:-bottom-7 left-0 w-full h-[1.5px] bg-gold-accent" />
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
              <span className="text-xs uppercase font-medium tracking-widest text-warm-beige/30">Sort:</span>
              <select
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs md:text-sm uppercase font-medium tracking-widest text-warm-beige focus:outline-none cursor-pointer border-b border-warm-beige/20 pb-1"
              >
                <option value="default" className="bg-obsidian">Featured</option>
                <option value="low" className="bg-obsidian">Price: Low - High</option>
                <option value="high" className="bg-obsidian">Price: High - Low</option>
              </select>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 md:gap-x-12 gap-y-20 lg:gap-y-32">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group"
              >
                <Link href={`/product/${product.id}`} className="flex flex-col gap-6">
                  {/* Gallery-style Image Frame */}
                  <div className="aspect-[3/4] bg-muted-brown/30 p-8 sm:p-12 lg:p-16 relative overflow-hidden rounded-2xl lg:rounded-3xl transition-colors duration-700 group-hover:bg-muted-brown/50 border border-warm-beige/5 mx-2 sm:mx-0 mb-4 sm:mb-0">
                    <div className="w-full h-full relative overflow-hidden rounded-xl lg:rounded-2xl shadow-sm">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
                      />
                    </div>
                    {/* Quick Add Button */}
                    <button
                      onClick={(e) => handleQuickAdd(e, product)}
                      className="absolute bottom-8 right-8 lg:bottom-12 lg:right-12 z-20 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out hover:scale-110"
                    >
                      <div className="w-12 h-12 bg-gold-accent rounded-full flex items-center justify-center text-rich-black shadow-xl">
                        <Plus size={20} strokeWidth={1.5} />
                      </div>
                    </button>
                  </div>

                  {/* Text Content */}
                  <div className="flex flex-col gap-3 px-4 sm:px-2">
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col gap-2">
                        <span className="text-gold-accent/70 font-sans font-medium tracking-[0.2em] uppercase text-[10px]">
                          {product.roast} Roast • Strength {product.strength}
                        </span>
                        <h3 className="text-2xl md:text-3xl font-serif text-warm-beige group-hover:text-warm-beige/70 transition-colors duration-500">
                          {product.name}
                        </h3>
                      </div>
                      <span className="text-lg font-sans text-gold-accent tracking-wider">
                        {product.price}
                      </span>
                    </div>
                    <p className="text-sm text-warm-beige/40 font-sans leading-relaxed max-w-[90%]">
                      {product.tagline}
                    </p>
                    <div className="w-0 h-[1.5px] bg-gold-accent/30 group-hover:w-full transition-all duration-1000 mt-4" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {/* Spacer between products and footer */}
        <div className="h-48 md:h-64" />
      </div>
    </div>
  )
}
