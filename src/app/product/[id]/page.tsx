'use client'

import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useParams } from 'next/navigation'
import { useRef, useState } from 'react'
import { ShoppingBag, Star, ArrowRight, Minus, Plus } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import Link from 'next/link'

const allProducts = {
  "morning-hustle": {
    name: "Morning Hustle",
    tagline: "Strong. Bold. Ritual.",
    description: "A dark roast with notes of Venezuelan chocolate and roasted hazelnuts. Designed for the early starters and the minds that never rest. Sourced from the high altitudes of Colombia and Brazil.",
    price: "₹499",
    roast: "Dark",
    strength: "5/5",
    image: "/image/WhatsApp Image 2026-03-30 at 11.12.09 PM.jpeg",
    storyImg: "/image/WhatsApp Image 2026-03-30 at 11.12.10 PM.jpeg"
  },
  "slow-sunday": {
    name: "Slow Sunday",
    tagline: "Smooth. Balanced. Serenity.",
    description: "A medium-light roast featuring Ethiopian Heirloom beans. Perfect for mornings that have no deadline. Delight in jasmine, citrus, and a hint of honey.",
    price: "₹399",
    roast: "Medium",
    strength: "3/5",
    image: "/image/WhatsApp Image 2026-03-30 at 11.12.09 PM (1).jpeg",
    storyImg: "/image/WhatsApp Image 2026-03-30 at 11.42.52 PM.jpeg"
  },
  "midnight-dark": {
    name: "Midnight Dark",
    tagline: "Intense. Deep. Mystique.",
    description: "Our darkest roast. Smoky, full-bodied, and deeply satisfying. Beans are pushed to the edge to unlock smoky, earthy, and bittersweet chocolate profiles.",
    price: "₹599",
    roast: "Dark",
    strength: "5/5",
    image: "/image/WhatsApp Image 2026-03-30 at 11.12.11 PM.jpeg",
    storyImg: "/image/WhatsApp Image 2026-03-30 at 11.42.51 PM.jpeg"
  }
}

export default function ProductDetailPage() {
  const params = useParams()
  const id = params.id as string
  const product = allProducts[id as keyof typeof allProducts] || allProducts["morning-hustle"]
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart({
      id: id,
      name: product.name,
      price: parseInt(product.price.replace('₹', '')),
      image: product.image,
      roast: product.roast,
      quantity
    })
  }
  
  return (
    <div className="bg-obsidian min-h-screen pt-32 md:pt-48 px-6 pb-32">
      <div className="container-custom">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-4 mb-12 text-[10px] uppercase tracking-widest font-bold text-warm-beige/30">
           <Link href="/shop" className="hover:text-gold-accent transition-colors">Shop</Link>
           <span>/</span>
           <span className="text-warm-beige">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-32 mb-48">
          {/* Image Side */}
          <div className="md:col-span-7">
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               className="aspect-[4/5] bg-coffee-brown overflow-hidden relative shadow-sm rounded-sm group"
             >
                <img 
                   src={product.image} 
                   alt={product.name} 
                   className="w-full h-full object-cover grayscale brightness-90 transition-all duration-[2s] group-hover:grayscale-0 group-hover:scale-105" 
                />
                <div className="absolute top-8 left-8 flex flex-col gap-2">
                   <div className="glass px-4 py-2 rounded-full">
                      <span className="text-[10px] uppercase tracking-widest font-bold text-coffee-brown">Artisan Roasted</span>
                   </div>
                </div>
             </motion.div>
          </div>

          {/* Info Side */}
          <div className="md:col-span-5 flex flex-col justify-center">
             <motion.div 
               initial={{ opacity: 0, x: 30 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
               className="flex flex-col gap-10"
             >
                <div className="flex flex-col gap-4">
                    <span className="text-gold-accent font-bold tracking-[0.4em] uppercase text-[10px]">{product.tagline}</span>
                    <h1 className="text-6xl md:text-8xl font-serif italic tracking-tighter leading-none">{product.name}</h1>
                </div>

                <div className="flex items-center gap-6">
                   <div className="flex gap-1">
                      {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" className="text-gold-accent" />)}
                   </div>
                   <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-coffee-brown/30">Based on 148 Ritualists</span>
                </div>

                <p className="text-warm-beige/60 text-lg md:text-xl font-medium leading-relaxed max-w-md italic">
                  “{product.description}”
                </p>
                
                <div className="flex items-end gap-8 border-b border-warm-beige/5 pb-10">
                   <div className="flex flex-col gap-1">
                      <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-warm-beige/30">Price</span>
                      <span className="text-5xl font-serif text-gold-accent italic leading-none">{product.price}</span>
                   </div>
                   <span className="text-[10px] uppercase tracking-widest font-bold text-warm-beige/30 mb-1">Standard 250g Pouch</span>
                </div>

                <div className="flex flex-col gap-8">
                   <div className="flex items-center gap-12">
                      <div className="flex items-center gap-6 border border-warm-beige/10 px-6 py-4 rounded-full">
                         <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="hover:text-gold-accent transition-colors"><Minus size={14} /></button>
                         <span className="text-sm font-bold min-w-[20px] text-center">{quantity}</span>
                         <button onClick={() => setQuantity(quantity + 1)} className="hover:text-gold-accent transition-colors"><Plus size={14} /></button>
                      </div>
                      <span className="text-[10px] uppercase tracking-widest font-bold text-gold-accent">In Stock & Ready</span>
                   </div>

                   <button onClick={handleAddToCart} className="premium-button w-full flex items-center justify-center gap-6 group">
                     Add To Ritual <ShoppingBag size={18} className="group-hover:rotate-12 transition-transform duration-500" />
                   </button>
                </div>
             </motion.div>
          </div>
        </div>

        {/* Storytelling Section */}
        <div className="mb-48 border-t border-coffee-brown/5 pt-48">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
              <div className="flex flex-col gap-16">
                 <div className="flex flex-col gap-6">
                    <span className="text-gold-accent font-bold tracking-[0.4em] uppercase text-[10px]">The Backstory</span>
                    <h2 className="text-6xl md:text-9xl font-serif italic leading-none">The Ritual Behind The Roast</h2>
                 </div>
                 <p className="text-warm-beige/50 text-lg leading-relaxed max-w-lg italic">
                   We believe coffee is the heartbeat of a focused mind. Every bean is selected with intention, every roast is a testament to patience. Brewora was born out of a desire to reclaim the morning.
                 </p>
                 <div className="grid grid-cols-2 gap-12">
                    <div className="flex flex-col gap-4 pl-8 border-l border-warm-beige/10 hover:border-gold-accent transition-colors duration-700">
                       <span className="text-[10px] uppercase font-bold tracking-widest text-gold-accent">Altitude</span>
                       <span className="text-3xl font-serif italic">1800m - 2200m</span>
                    </div>
                    <div className="flex flex-col gap-4 pl-8 border-l border-warm-beige/10 hover:border-gold-accent transition-colors duration-700">
                       <span className="text-[10px] uppercase font-bold tracking-widest text-gold-accent">Process</span>
                       <span className="text-3xl font-serif italic">Sun Dried</span>
                    </div>
                 </div>
              </div>
              
              <div className="relative group">
                 <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="aspect-square bg-coffee-brown overflow-hidden rounded-sm shadow-2xl relative"
                 >
                    <img src={product.storyImg} className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-90 transition-all duration-[2s] ease-out" />
                    <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                       <span className="text-warm-beige font-serif italic text-4xl md:text-7xl leading-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000">The Soul Of Coffee.</span>
                    </div>
                 </motion.div>
                 <div className="absolute -z-10 -bottom-12 -left-12 w-64 h-64 bg-gold-accent/10 blur-[100px] rounded-full" />
              </div>
           </div>
        </div>

        {/* Reviews Section */}
        <div className="pb-32 border-t border-coffee-brown/5 pt-48">
           <div className="flex flex-col items-center mb-32 text-center gap-6">
                <span className="text-gold-accent font-bold tracking-[0.4em] uppercase text-[10px]">Testimonials</span>
                <h2 className="text-6xl md:text-8xl font-serif italic">Ritualist Reviews</h2>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { author: "Rahul K", text: "Truly the best coffee experience I've had. The notes are exactly as described. A Sanctuary in a cup.", date: "March 24, 2024" },
                { author: "Sara L", text: "I look forward to my morning pour-over every single day now. Brewora is a game changer for my focus.", date: "March 20, 2024" },
                { author: "Mark J", text: "Fast shipping and the aroma when you open the bag is heavenly. You can smell the quality immediately.", date: "March 15, 2024" }
              ].map((review, i) => (
                <motion.div 
                   key={i}
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: i * 0.1 }}
                   className="p-12 border border-warm-beige/5 bg-muted-brown/30 shadow-sm flex flex-col gap-8 group hover:border-gold-accent transition-colors duration-700"
                >
                   <div className="flex gap-1">
                      {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="currentColor" className="text-gold-accent" />)}
                   </div>
                   <p className="text-2xl font-serif italic leading-snug">“{review.text}”</p>
                   <div className="flex flex-col gap-3 mt-auto">
                      <div className="w-12 h-[1px] bg-coffee-brown/10 group-hover:w-full transition-all duration-[1.5s]" />
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] uppercase font-bold tracking-widest">{review.author}</span>
                        <span className="text-[10px] uppercase tracking-widest text-coffee-brown/30 italic">{review.date}</span>
                      </div>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>
      </div>
    </div>
  )
}
