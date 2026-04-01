'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, CheckCircle2, ShieldCheck, Lock } from 'lucide-react'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { useState } from 'react'

export default function CheckoutPage() {
  const { cartItems, cartTotal } = useCart()
  const [placed, setPlaced] = useState(false)

  const shipping = cartTotal >= 499 ? 0 : 99
  const finalTotal = cartTotal + shipping

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const sectionVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { 
        type: 'spring', 
        damping: 25, 
        stiffness: 70 
      }
    } as any
  }

  if (placed) {
    return (
      <div className="bg-obsidian min-h-screen pt-48 px-6 flex flex-col items-center justify-center text-center pb-32">
        <motion.div 
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-12 max-w-lg mx-auto"
        >
          <motion.div 
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', damping: 15, stiffness: 100, delay: 0.3 }}
            className="w-32 h-32 bg-gold-accent/10 rounded-full flex items-center justify-center mx-auto text-gold-accent shadow-2xl"
          >
            <CheckCircle2 size={48} strokeWidth={1.5} />
          </motion.div>
          <div className="flex flex-col gap-6">
            <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-4xl md:text-6xl font-serif italic text-warm-beige leading-none"
            >
                Order Secured.
            </motion.h1>
            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-warm-beige/40 text-lg italic max-w-sm mx-auto"
            >
                Your ritual is being prepared. We will notify you once the beans leave our roastery.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mx-auto"
          >
            <Link href="/shop">
                <button className="premium-button">Continue Browsing</button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="bg-obsidian min-h-screen pt-32 md:pt-48 px-6 md:px-24 pb-32 overflow-x-hidden">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-[1440px] mx-auto"
      >
        <motion.div variants={sectionVariants}>
            <Link href="/cart" className="flex items-center gap-4 text-[10px] uppercase font-bold tracking-widest text-warm-beige/30 hover:text-gold-accent transition-colors mb-12 group w-fit">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Return to Selection
            </Link>
        </motion.div>
        
        <motion.header variants={sectionVariants} className="mb-20 border-b border-warm-beige/10 pb-10">
          <h1 className="text-5xl md:text-7xl font-serif tracking-tighter italic leading-none">Secure Checkout.</h1>
        </motion.header>

        <div className="flex flex-col lg:flex-row gap-24 items-start">
          {/* Form Side - Left */}
          <div className="lg:w-[60%] flex flex-col gap-24 w-full">
            
            {/* 1. Contact Information */}
            <motion.section variants={sectionVariants} className="flex flex-col gap-10">
              <div className="flex items-center gap-6">
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold-accent">01</span>
                <h2 className="text-3xl font-serif italic text-warm-beige">Contact Information</h2>
              </div>
              <div className="grid grid-cols-1 gap-10">
                <div className="group relative">
                  <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-warm-beige/40 block mb-2 px-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="ritual@brewora.com" 
                    className="w-full bg-transparent border-b border-warm-beige/10 py-4 px-1 text-sm text-warm-beige placeholder:text-warm-beige/10 focus:outline-none focus:border-gold-accent transition-colors font-sans" 
                  />
                </div>
              </div>
            </motion.section>

            {/* 2. Shipping Address */}
            <motion.section variants={sectionVariants} className="flex flex-col gap-10">
              <div className="flex items-center gap-6">
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold-accent">02</span>
                <h2 className="text-3xl font-serif italic text-warm-beige">Shipping Ritual</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                <div className="group relative">
                  <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-warm-beige/40 block mb-2 px-1">First Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-warm-beige/10 py-4 px-1 text-sm text-warm-beige focus:outline-none focus:border-gold-accent transition-colors" />
                </div>
                <div className="group relative">
                  <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-warm-beige/40 block mb-2 px-1">Last Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-warm-beige/10 py-4 px-1 text-sm text-warm-beige focus:outline-none focus:border-gold-accent transition-colors" />
                </div>
                <div className="group relative md:col-span-2">
                  <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-warm-beige/40 block mb-2 px-1">Street Address</label>
                  <input type="text" className="w-full bg-transparent border-b border-warm-beige/10 py-4 px-1 text-sm text-warm-beige focus:outline-none focus:border-gold-accent transition-colors" />
                </div>
                <div className="group relative">
                  <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-warm-beige/40 block mb-2 px-1">City</label>
                  <input type="text" className="w-full bg-transparent border-b border-warm-beige/10 py-4 px-1 text-sm text-warm-beige focus:outline-none focus:border-gold-accent transition-colors" />
                </div>
                <div className="group relative">
                  <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-warm-beige/40 block mb-2 px-1">Postal Code</label>
                  <input type="text" className="w-full bg-transparent border-b border-warm-beige/10 py-4 px-1 text-sm text-warm-beige focus:outline-none focus:border-gold-accent transition-colors" />
                </div>
              </div>
            </motion.section>

            {/* 3. Payment Method */}
            <motion.section variants={sectionVariants} className="flex flex-col gap-10">
              <div className="flex items-center gap-6">
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold-accent">03</span>
                <h2 className="text-3xl font-serif italic text-warm-beige">Payment Method</h2>
              </div>
              
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between p-8 border border-gold-accent/40 bg-gold-accent/5 cursor-pointer hover:bg-gold-accent/10 transition-colors">
                  <div className="flex items-center gap-6">
                    <div className="w-4 h-4 rounded-full border border-gold-accent flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-gold-accent"></div>
                    </div>
                    <span className="text-xs font-bold tracking-[0.2em] uppercase text-warm-beige">Credit / Debit Card</span>
                  </div>
                  <ShieldCheck size={18} className="text-gold-accent" />
                </div>
                
                <div className="p-8 border border-warm-beige/5 hover:border-warm-beige/10 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-6">
                    <div className="w-4 h-4 rounded-full border border-warm-beige/10 group-hover:border-warm-beige/30 transition-colors"></div>
                    <span className="text-xs font-bold tracking-[0.2em] uppercase text-warm-beige/40 group-hover:text-warm-beige/60">UPI / Digital Ritual</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 pt-4">
                <div className="group relative md:col-span-2">
                  <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-warm-beige/40 block mb-2 px-1">Card Number</label>
                  <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-transparent border-b border-warm-beige/10 py-4 px-1 text-sm text-warm-beige placeholder:text-warm-beige/5 focus:outline-none focus:border-gold-accent transition-colors" />
                </div>
                <div className="group relative">
                  <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-warm-beige/40 block mb-2 px-1">Expiry Date</label>
                  <input type="text" placeholder="MM / YY" className="w-full bg-transparent border-b border-warm-beige/10 py-4 px-1 text-sm text-warm-beige placeholder:text-warm-beige/5 focus:outline-none focus:border-gold-accent transition-colors" />
                </div>
                <div className="group relative">
                  <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-warm-beige/40 block mb-2 px-1">Security Code</label>
                  <input type="text" placeholder="CVV" className="w-full bg-transparent border-b border-warm-beige/10 py-4 px-1 text-sm text-warm-beige placeholder:text-warm-beige/5 focus:outline-none focus:border-gold-accent transition-colors" />
                </div>
              </div>
            </motion.section>
          </div>

          {/* Summary Side - Right */}
          <motion.div variants={sectionVariants} className="lg:w-[40%] w-full sticky top-40">
            <motion.div 
               className="bg-muted-brown/10 backdrop-blur-xl border border-warm-beige/5 p-10 md:p-14 flex flex-col gap-10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] rounded-sm"
            >
               <h2 className="text-2xl font-serif italic text-warm-beige border-b border-warm-beige/5 pb-6">Final Ritual Overview</h2>
               
               <div className="flex flex-col gap-8 max-h-[40vh] overflow-y-auto pr-4 custom-scrollbar">
                  {cartItems.map((item) => (
                    <motion.div 
                      key={item.id} 
                      layout
                      className="flex gap-6 items-center group"
                    >
                       <div className="w-16 h-20 bg-coffee-brown overflow-hidden shrink-0 shadow-lg">
                          <img src={item.image} className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-700" alt={item.name} />
                       </div>
                       <div className="flex-1 flex flex-col gap-1">
                          <h4 className="text-lg font-serif italic text-warm-beige leading-none">{item.name}</h4>
                          <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-gold-accent/60">{item.roast} Roast • Qty: {item.quantity}</span>
                       </div>
                       <span className="text-sm font-serif italic text-warm-beige/60">₹{item.price * item.quantity}</span>
                    </motion.div>
                  ))}
               </div>

               <div className="flex flex-col gap-6 pt-10 border-t border-warm-beige/10">
                   <div className="flex justify-between items-center text-warm-beige/40">
                       <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Subtotal</span>
                       <span className="text-lg font-serif italic font-medium">₹{cartTotal}</span>
                   </div>
                   <div className="flex justify-between items-center text-warm-beige/40">
                       <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Shipping</span>
                       <span className="text-lg font-serif italic font-medium text-gold-accent">
                          {shipping === 0 ? 'Complimentary' : `₹${shipping}`}
                       </span>
                   </div>
                   
                   <div className="w-full h-[1px] bg-warm-beige/10 my-2" />
                   
                   <div className="flex justify-between items-end">
                       <div className="flex flex-col gap-1">
                          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-warm-beige">Total</span>
                          <span className="text-[8px] uppercase tracking-widest text-warm-beige/20 italic">Inc. localized taxes</span>
                       </div>
                       <motion.span 
                          key={finalTotal}
                          initial={{ scale: 1.1, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="text-5xl font-serif italic text-gold-accent leading-none"
                       >
                          ₹{finalTotal}
                       </motion.span>
                   </div>
               </div>

               <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setPlaced(true)}
                  className="premium-button w-full mt-6 py-5 flex items-center justify-center gap-4 group"
               >
                  <span>Place Your Order</span>
                  <CheckCircle2 size={16} className="group-hover:scale-110 transition-transform" />
               </motion.button>

               <div className="flex items-center gap-2 justify-center text-warm-beige/20 text-[8px] uppercase tracking-[0.3em] italic">
                  <Lock size={10} /> Fully Encrypted Secure Checkout
               </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
    )
}
