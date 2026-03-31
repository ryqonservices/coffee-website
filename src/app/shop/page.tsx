'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Filter } from 'lucide-react'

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

  const filteredProducts = (filter === 'All' 
    ? allProducts 
    : allProducts.filter(p => p.roast === filter))
    .sort((a, b) => {
      if (sortBy === 'low') return parseInt(a.price.replace('₹', '')) - parseInt(b.price.replace('₹', ''))
      if (sortBy === 'high') return parseInt(b.price.replace('₹', '')) - parseInt(a.price.replace('₹', ''))
      return 0
    })

  return (
    <div className="bg-warm-beige min-h-screen pt-32 md:pt-48 pb-32 px-6">
      <div className="container-custom">
        <header className="flex flex-col gap-12 mb-32">
          <div className="flex flex-col gap-6 max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-gold-accent font-bold tracking-[0.4em] uppercase text-[10px]"
            >
              The Collection
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-7xl md:text-[10rem] font-serif tracking-tighter italic leading-none"
            >
              Artisan <br/> Selection
            </motion.h1>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 border-t border-coffee-brown/5 pt-12">
             <div className="flex flex-wrap items-center gap-10 md:gap-16">
                <div className="flex items-center gap-8 border-r border-coffee-brown/5 pr-10">
                   <span className="text-[9px] uppercase font-bold tracking-widest text-coffee-brown/30 flex items-center gap-3">
                       <Filter size={10} /> Roast:
                   </span>
                   <div className="flex items-center gap-6">
                      {roasts.map((r) => (
                        <button 
                          key={r}
                          onClick={() => setFilter(r)}
                          className={`text-[9px] uppercase tracking-[0.2em] font-bold transition-all duration-500 relative group`}
                        >
                          <span className={filter === r ? 'text-coffee-brown' : 'text-coffee-brown/30 group-hover:text-coffee-brown'}>
                              {r}
                          </span>
                          {filter === r && (
                              <motion.div layoutId="filterUnderline" className="absolute -bottom-1 left-0 w-full h-[1px] bg-gold-accent" />
                          )}
                        </button>
                      ))}
                   </div>
                </div>

                <div className="flex items-center gap-6">
                   <span className="text-[9px] uppercase font-bold tracking-widest text-coffee-brown/30">Sort:</span>
                   <select 
                     onChange={(e) => setSortBy(e.target.value)}
                     className="bg-transparent text-[10px] uppercase font-bold tracking-widest text-coffee-brown focus:outline-none cursor-pointer"
                   >
                     <option value="default">Default</option>
                     <option value="low">Price: Low to High</option>
                     <option value="high">Price: High to Low</option>
                   </select>
                </div>
             </div>
             <p className="text-[9px] uppercase tracking-widest font-bold text-coffee-brown/20 italic">
                Displaying {filteredProducts.length} Blends
             </p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-24">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, i) => (
              <motion.div 
                 key={product.id}
                 layout
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, scale: 0.95 }}
                 transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                 className="group"
              >
                <Link href={`/product/${product.id}`} className="flex flex-col gap-8">
                  <div className="aspect-[4/5] bg-coffee-brown overflow-hidden relative rounded-[32px] shadow-sm group-hover:shadow-2xl transition-all duration-700">
                     <div className="absolute inset-0 bg-rich-black/5 group-hover:bg-transparent transition-all duration-700 z-10" />
                     <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-all duration-[1.5s] group-hover:scale-105" 
                     />
                     <div className="absolute bottom-6 left-6 z-20 flex flex-col gap-2">
                        <span className="bg-warm-beige px-3 py-1.5 text-[9px] uppercase tracking-widest font-black shadow-xl border border-coffee-brown/10 rounded-full w-fit">
                            Strength: {product.strength}
                        </span>
                     </div>
                     <div className="absolute bottom-6 right-6 z-20 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                        <div className="w-10 h-10 bg-warm-beige rounded-full flex items-center justify-center text-rich-black shadow-2xl">
                           <ArrowRight size={16} />
                        </div>
                     </div>
                  </div>
                  
                  <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-end">
                       <div className="flex flex-col gap-2">
                          <span className="text-gold-accent font-bold tracking-[0.3em] uppercase text-[9px]">{product.roast} Roast</span>
                          <h3 className="text-3xl md:text-4xl font-serif group-hover:text-gold-accent transition-colors duration-500 italic leading-none text-coffee-brown">{product.name}</h3>
                       </div>
                       <span className="text-2xl font-serif text-coffee-brown italic font-bold">{product.price}</span>
                    </div>
                    <p className="text-sm text-coffee-brown font-bold italic leading-relaxed max-w-[280px]">“{product.tagline}”</p>
                    <div className="w-12 h-[1px] bg-coffee-brown/20 group-hover:w-full transition-all duration-1000" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
