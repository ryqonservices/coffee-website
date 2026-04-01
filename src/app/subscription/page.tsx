'use client'

import { motion } from 'framer-motion'
import { Check, Calendar, Star, TrendingDown, ArrowRight, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function SubscriptionPage() {
  const [frequency, setFrequency] = useState('monthly')
  const [selectedPlan, setSelectedPlan] = useState('ritualist')

  const plans = [
    {
      id: "curious",
      name: "The Curious",
      desc: "For the occasional enthusiast. 1 Bag of your choice.",
      price: frequency === 'weekly' ? '₹399' : frequency === 'bi-weekly' ? '₹449' : '₹499'
    },
    {
      id: "ritualist",
      name: "The Ritualist",
      desc: "Our most popular. 2 Bags, perfectly spaced for daily brewing.",
      price: frequency === 'weekly' ? '₹749' : frequency === 'bi-weekly' ? '₹849' : '₹949',
      popular: true
    },
    {
      id: "obsessed",
      name: "The Obsessed",
      desc: "Never run out. 4 Bags for the household that runs on caffeine.",
      price: frequency === 'weekly' ? '₹1399' : frequency === 'bi-weekly' ? '₹1599' : '₹1799'
    }
  ]

  const frequencies = [
    { id: 'weekly', label: 'Weekly', sub: 'Max freshness' },
    { id: 'bi-weekly', label: 'Bi-Weekly', sub: 'Most common' },
    { id: 'monthly', label: 'Monthly', sub: 'Stock up' }
  ]

  return (
    <div className="bg-obsidian min-h-screen pt-40 md:pt-56 px-6 md:px-12 lg:px-24 pb-64 md:pb-96">
      <div className="max-w-[1400px] mx-auto">
        
        {/* HEADER */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-32 border-b border-warm-beige/10 pb-20">
          <div className="flex flex-col gap-8 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-6"
            >
              <span className="w-12 h-px bg-gold-accent" />
              <span className="text-[10px] tracking-[0.4em] font-medium uppercase text-gold-accent">Memberships</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-[6rem] font-serif tracking-tighter italic leading-tight text-warm-beige"
            >
              The Daily <span className="text-gold-accent">Ritual.</span>
            </motion.h1>
          </div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-lg text-warm-beige/50 italic leading-relaxed max-w-md md:pb-4"
          >
            Delivered fresh from our roastery to your door. Customizable, flexible, and effortlessly yours. Cancel or pause anytime.
          </motion.p>
        </header>

        {/* MAIN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 relative">
          
          {/* LEFT: BENEFITS & TRUST */}
          <div className="lg:col-span-4 flex flex-col gap-16 lg:sticky lg:top-48 h-fit">
            <div className="flex flex-col gap-10 bg-muted-brown/20 p-8 md:p-12 rounded-3xl border border-warm-beige/5 shadow-xl">
              <h3 className="text-2xl font-serif italic text-warm-beige border-b border-warm-beige/5 pb-6">Member Privileges</h3>
              <div className="flex flex-col gap-10">
                 {[
                   { icon: <Calendar size={18} />, title: "Roaster to Door", desc: "Shipped within 24 hours of roasting." },
                   { icon: <TrendingDown size={18} />, title: "Preferred Pricing", desc: "Enjoy 15-20% off retail permanently." },
                   { icon: <Star size={18} />, title: "First Access", desc: "Priority for limited edition micro-lots." }
                 ].map((benefit, i) => (
                   <div key={i} className="flex items-start gap-6 group">
                       <div className="w-10 h-10 rounded-full bg-obsidian border border-warm-beige/10 flex items-center justify-center shrink-0 text-gold-accent group-hover:bg-gold-accent group-hover:text-rich-black transition-colors duration-500">
                         {benefit.icon}
                       </div>
                       <div className="flex flex-col gap-2 pt-1">
                          <span className="font-bold text-[10px] tracking-[0.2em] uppercase text-warm-beige">{benefit.title}</span>
                          <p className="text-sm text-warm-beige/40 italic leading-relaxed">{benefit.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
            </div>

            <div className="flex items-center gap-4 px-4 opacity-60">
              <ShieldCheck size={20} className="text-warm-beige" />
              <span className="text-[10px] uppercase tracking-widest font-bold text-warm-beige">Secure Checkout & Easy Cancellations</span>
            </div>
          </div>

          {/* RIGHT: CONFIGURATOR */}
          <div className="lg:col-span-8 flex flex-col gap-24">
            
             {/* STEP 1 */}
             <div className="flex flex-col gap-12">
                <div className="flex items-center gap-6 border-b border-warm-beige/10 pb-6">
                  <span className="text-[8px] font-black uppercase tracking-[0.4em] bg-gold-accent text-rich-black px-3 py-1 rounded-full">01</span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-warm-beige/60">Select Frequency</span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative">
                  {frequencies.map((freq) => {
                    const isActive = frequency === freq.id
                    return (
                      <button 
                        key={freq.id}
                        onClick={() => setFrequency(freq.id)}
                        className={`relative group flex flex-col items-center justify-center p-8 transition-all duration-500 rounded-3xl border overflow-hidden ${isActive ? 'bg-muted-brown/40 border-gold-accent shadow-xl' : 'bg-transparent border-warm-beige/5 hover:border-warm-beige/20'}`}
                      >
                        {/* Background glow if active */}
                        {isActive && (
                          <motion.div layoutId="freqGlow" className="absolute inset-0 bg-gold-accent/5 pointer-events-none" />
                        )}
                        <span className={`text-[11px] uppercase tracking-[0.25em] font-bold z-10 ${isActive ? 'text-gold-accent' : 'text-warm-beige/50 group-hover:text-warm-beige'}`}>
                          {freq.label}
                        </span>
                        <span className={`text-xs italic mt-2 z-10 transition-colors ${isActive ? 'text-warm-beige' : 'text-warm-beige/30'}`}>
                          {freq.sub}
                        </span>
                      </button>
                    )
                  })}
                </div>
             </div>

             {/* STEP 2 */}
             <div className="flex flex-col gap-12">
                <div className="flex items-center gap-6 border-b border-warm-beige/10 pb-6">
                  <span className="text-[8px] font-black uppercase tracking-[0.4em] bg-gold-accent text-rich-black px-3 py-1 rounded-full">02</span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-warm-beige/60">Select Plan Base</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {plans.map((plan) => {
                    const isActive = selectedPlan === plan.id
                    
                    return (
                      <div 
                        key={plan.id}
                        onClick={() => setSelectedPlan(plan.id)}
                        className={`relative flex flex-col gap-8 p-10 transition-all duration-500 cursor-pointer rounded-3xl border ${isActive ? 'bg-muted-brown/60 border-gold-accent shadow-2xl scale-[1.02]' : 'bg-transparent border-warm-beige/5 hover:border-warm-beige/20'}`}
                        style={{ zIndex: isActive ? 10 : 1 }}
                      >
                         {plan.popular && (
                           <div className={`absolute top-0 right-10 -translate-y-1/2 text-[9px] uppercase tracking-[0.2em] font-bold px-4 py-1.5 rounded-full shadow-md transition-colors ${isActive ? 'bg-gold-accent text-rich-black' : 'bg-warm-beige/10 text-warm-beige/50'}`}>
                              Favorite
                           </div>
                         )}
                         
                         <div className="flex flex-col gap-3">
                            <div className="flex justify-between items-start">
                              <span className="font-serif italic text-3xl text-warm-beige leading-none">{plan.name}</span>
                              {/* Custom Radio Button */}
                              <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${isActive ? 'border-gold-accent bg-gold-accent shadow-[0_0_15px_rgba(238,197,143,0.3)]' : 'border-warm-beige/20'}`}>
                                 {isActive && <Check size={14} strokeWidth={3} className="text-rich-black" />}
                              </div>
                            </div>
                            <p className="text-sm text-warm-beige/40 italic leading-relaxed pt-2 h-16">{plan.desc}</p>
                         </div>
                         
                         <div className="flex items-end gap-2 mt-auto pt-6 border-t border-warm-beige/5">
                            <span className="text-4xl font-serif italic text-warm-beige tracking-tight leading-none">{plan.price}</span>
                            <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-warm-beige/30 mb-1 flex flex-col">
                              <span>Per</span>
                              <span>{frequency.replace('-', ' ')}</span>
                            </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
             </div>

             {/* CHECKOUT ROW */}
             <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-12 border-t border-warm-beige/10">
                <div className="flex flex-col gap-2 text-center md:text-left">
                  <span className="text-2xl font-serif italic text-warm-beige">Ready to proceed?</span>
                  <span className="text-xs font-sans text-warm-beige/40 uppercase tracking-widest font-bold">You won't be charged yet.</span>
                </div>
                
                <Link href="/checkout" className="w-full md:w-auto">
                  <button className="premium-button w-full md:w-auto flex items-center justify-center gap-6 group py-5 px-10">
                     Review & Checkout 
                     <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-500" />
                  </button>
                </Link>
             </div>
          </div>
        </div>

        {/* Spacer between content and footer */}
        <div className="h-48 md:h-64" />

      </div>
    </div>
  )
}
