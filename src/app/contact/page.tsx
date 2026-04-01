'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { MapPin, Phone, Mail, Send, CheckCircle2 } from 'lucide-react'

export default function ContactPage() {
  const [formState, setFormState] = useState('idle')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('submitting')
    setTimeout(() => setFormState('success'), 2000)
  }

  return (
    <div className="bg-obsidian min-h-screen pt-40 md:pt-56 px-6 md:px-12 lg:px-24 pb-64 md:pb-96 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        
        {/* PREMIUM EDITORIAL HERO */}
        <header className="mb-32 border-b border-warm-beige/10 pb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-6 mb-12"
          >
            <span className="w-12 h-px bg-gold-accent" />
            <span className="text-[10px] tracking-[0.4em] font-medium uppercase text-gold-accent">Let's Connect</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-7xl lg:text-[6.5rem] font-serif tracking-tight italic leading-[1.1] text-warm-beige max-w-4xl"
          >
            Say Hello<span className="text-gold-accent">.</span> We are always listening.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-warm-beige/50 text-lg md:text-2xl font-serif italic max-w-2xl mt-12"
          >
            Whether you have questions about our micro-batch roasting process, want to partner with us, or simply wish to share your morning ritual.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 relative">
           {/* Info Side */}
           <div className="lg:col-span-5 flex flex-col gap-16">
              <div className="flex flex-col gap-10">
                 {[
                    { icon: MapPin, label: "Studio", value: "123 Ritual Lane, Bangalore" },
                    { icon: Phone, label: "Concierge", value: "+91 98765 43210" },
                    { icon: Mail, label: "Inquiries", value: "hello@brewora.com" }
                 ].map((item, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-8 group"
                    >
                        <div className="w-12 h-12 rounded-full border border-warm-beige/10 text-warm-beige flex items-center justify-center shrink-0 group-hover:bg-gold-accent group-hover:border-gold-accent group-hover:text-rich-black transition-all duration-700">
                           <item.icon size={16} strokeWidth={1.5} />
                        </div>
                        <div className="flex flex-col gap-2 pt-1 border-b border-warm-beige/5 pb-8 w-full">
                            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-warm-beige/30">{item.label}</span>
                            <span className="text-xl md:text-2xl font-serif italic text-warm-beige group-hover:text-gold-accent transition-colors duration-500">{item.value}</span>
                        </div>
                    </motion.div>
                 ))}
              </div>

              {/* Decorative Map/Image Card */}
              <div className="aspect-[16/9] w-full bg-muted-brown/20 overflow-hidden rounded-3xl border border-warm-beige/5 shadow-2xl relative group">
                  <img 
                    src="/image/WhatsApp Image 2026-03-30 at 11.12.09 PM (1).jpeg" 
                    className="w-full h-full object-cover contrast-125 brightness-50 group-hover:brightness-75 transition-all duration-[2s] hover:scale-105" 
                  />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                     <span className="border border-warm-beige/20 backdrop-blur-sm px-8 py-3 rounded-full text-[9px] font-bold uppercase tracking-[0.4em] text-warm-beige">Find Us</span>
                  </div>
              </div>
           </div>

           {/* Form Side */}
           <div className="lg:col-span-7">
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-muted-brown/20 p-10 md:p-16 lg:p-20 border border-warm-beige/5 shadow-2xl rounded-3xl relative h-full flex flex-col justify-center"
              >
                 <AnimatePresence mode="wait">
                    {formState !== 'success' ? (
                       <motion.div
                          key="form"
                          exit={{ opacity: 0, scale: 0.95 }}
                       >
                          <form onSubmit={handleSubmit} className="flex flex-col gap-12">
                             <div className="flex flex-col gap-10">
                                <div className="flex flex-col md:flex-row gap-10">
                                   <div className="flex-1 flex flex-col gap-4 border-b border-warm-beige/10 py-4 group focus-within:border-gold-accent transition-colors duration-700">
                                      <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-warm-beige/50 group-focus-within:text-gold-accent transition-colors">Your Name</label>
                                      <input type="text" required className="bg-transparent border-none focus:outline-none text-2xl md:text-3xl font-serif italic text-warm-beige placeholder:text-warm-beige/10" placeholder="Rahul R." />
                                   </div>
                                   <div className="flex-1 flex flex-col gap-4 border-b border-warm-beige/10 py-4 group focus-within:border-gold-accent transition-colors duration-700">
                                      <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-warm-beige/50 group-focus-within:text-gold-accent transition-colors">Email Address</label>
                                      <input type="email" required className="bg-transparent border-none focus:outline-none text-2xl md:text-3xl font-serif italic text-warm-beige placeholder:text-warm-beige/10" placeholder="rahul@example.com" />
                                   </div>
                                </div>
                                <div className="flex flex-col gap-4 border-b border-warm-beige/10 py-4 group focus-within:border-gold-accent transition-colors duration-700">
                                   <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-warm-beige/50 group-focus-within:text-gold-accent transition-colors">Message</label>
                                   <textarea required rows={3} className="bg-transparent border-none focus:outline-none text-2xl md:text-3xl font-serif italic text-warm-beige placeholder:text-warm-beige/10 resize-none" placeholder="Tell us about your ritual..." />
                                </div>
                             </div>
                             
                             <div className="pt-8">
                               <button 
                                  disabled={formState === 'submitting'}
                                  type="submit"
                                  className="premium-button w-full sm:w-auto px-12 py-5 flex items-center justify-center gap-6 group disabled:opacity-50"
                               >
                                  {formState === 'idle' ? (
                                     <>Send Message <Send size={16} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-700" /></>
                                  ) : "Initiating Ritual..."}
                               </button>
                             </div>
                          </form>
                       </motion.div>
                    ) : (
                       <motion.div
                          key="success"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex flex-col items-center justify-center py-32 text-center gap-8"
                       >
                          <div className="w-24 h-24 rounded-full bg-gold-accent/10 flex items-center justify-center text-gold-accent border border-gold-accent/20">
                             <CheckCircle2 size={40} className="text-gold-accent" />
                          </div>
                          <div className="flex flex-col gap-4 max-w-sm">
                             <h3 className="text-5xl font-serif italic text-warm-beige leading-none">Message Sent.</h3>
                             <p className="text-warm-beige/50 text-lg italic mt-4">We'll respond to your inquiry within 24 hours.</p>
                          </div>
                          <button onClick={() => setFormState('idle')} className="text-[10px] uppercase tracking-widest font-bold text-warm-beige/40 hover:text-gold-accent transition-colors border-b border-transparent hover:border-gold-accent/20 pb-1 mt-8">Send another message</button>
                       </motion.div>
                    )}
                 </AnimatePresence>
              </motion.div>
           </div>
        </div>

        {/* Spacer between content and footer */}
        <div className="h-48 md:h-64" />

      </div>
    </div>
  )
}
