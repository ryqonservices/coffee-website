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
    <div className="bg-warm-beige min-h-screen pt-32 md:pt-48 px-6 pb-32 overflow-hidden">
      <div className="container-custom">
        <header className="mb-32 border-b border-coffee-brown/5 pb-24">
           <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-gold-accent font-bold tracking-[0.4em] uppercase text-[10px] block mb-8"
           >
              Let's Connect
           </motion.span>
           <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-7xl md:text-[14rem] font-serif tracking-tighter leading-[0.8] italic"
           >
              Say Hello<span className="text-gold-accent">.</span>
           </motion.h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 lg:gap-32">
           {/* Info Side */}
           <div className="lg:col-span-5 flex flex-col gap-16">
              <div className="flex flex-col gap-10">
                 <h2 className="text-4xl md:text-5xl font-serif italic text-coffee-brown">Inquire About <br/> Our Rituals</h2>
                 <p className="text-muted-brown/60 text-lg leading-relaxed max-w-sm italic">
                    Whether you have questions about our roasting process or want to partner with us, we'd love to hear from you.
                 </p>
              </div>

              <div className="flex flex-col gap-8">
                 {[
                    { icon: MapPin, label: "Studio", value: "123 Ritual Lane, Bangalore, India" },
                    { icon: Phone, label: "Ritual Support", value: "+91 98765 43210" },
                    { icon: Mail, label: "General Inquiries", value: "hello@brewora.coffee" }
                 ].map((item, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-8 group"
                    >
                        <div className="w-14 h-14 rounded-full border border-coffee-brown/5 flex items-center justify-center group-hover:bg-gold-accent group-hover:border-gold-accent group-hover:text-rich-black transition-all duration-700">
                           <item.icon size={18} strokeWidth={1.5} />
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-coffee-brown/30">{item.label}</span>
                            <span className="text-lg font-serif italic text-coffee-brown">{item.value}</span>
                        </div>
                    </motion.div>
                 ))}
              </div>

              <div className="aspect-[16/9] w-full bg-coffee-brown overflow-hidden rounded-sm shadow-2xl relative group mt-12">
                  <img 
                    src="https://images.unsplash.com/photo-1541167760496-16295cb7c726?auto=format&fit=crop&q=80" 
                    className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 transition-all duration-[2s] ease-out" 
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                     <button className="glass px-8 py-4 text-[10px] font-bold uppercase tracking-[0.4em] text-white hover:bg-gold-accent hover:border-gold-accent hover:text-rich-black transition-all duration-700">View Roastery Map</button>
                  </div>
              </div>
           </div>

           {/* Form Side */}
           <div className="lg:col-span-7">
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-[#FDFBF7] p-12 md:p-24 border border-coffee-brown/5 shadow-sm rounded-sm relative"
              >
                 <AnimatePresence mode="wait">
                    {formState !== 'success' ? (
                       <motion.div
                          key="form"
                          exit={{ opacity: 0, scale: 0.95 }}
                       >
                          <form onSubmit={handleSubmit} className="flex flex-col gap-12">
                             <div className="flex flex-col gap-6">
                                <div className="flex flex-col md:flex-row gap-12">
                                   <div className="flex-1 flex flex-col gap-4 border-b border-coffee-brown/5 py-4 group focus-within:border-gold-accent transition-colors duration-700">
                                      <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-coffee-brown/30">Your Name</label>
                                      <input type="text" required className="bg-transparent border-none focus:outline-none text-2xl font-serif italic text-coffee-brown" placeholder="Rahul R." />
                                   </div>
                                   <div className="flex-1 flex flex-col gap-4 border-b border-coffee-brown/5 py-4 group focus-within:border-gold-accent transition-colors duration-700">
                                      <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-coffee-brown/30">Email Address</label>
                                      <input type="email" required className="bg-transparent border-none focus:outline-none text-2xl font-serif italic text-coffee-brown" placeholder="rahul@example.com" />
                                   </div>
                                </div>
                                <div className="flex flex-col gap-4 border-b border-coffee-brown/5 py-8 group focus-within:border-gold-accent transition-colors duration-700">
                                   <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-coffee-brown/30">Message</label>
                                   <textarea required rows={4} className="bg-transparent border-none focus:outline-none text-2xl font-serif italic text-coffee-brown resize-none" placeholder="Tell us about your ritual." />
                                </div>
                             </div>
                             
                             <button 
                                disabled={formState === 'submitting'}
                                type="submit"
                                className="premium-button w-full flex items-center justify-center gap-6 group disabled:opacity-50"
                             >
                                {formState === 'idle' ? (
                                   <>Send Message <Send size={18} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-700" /></>
                                ) : "Initiating Ritual..."}
                             </button>
                          </form>
                       </motion.div>
                    ) : (
                       <motion.div
                          key="success"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex flex-col items-center justify-center py-24 text-center gap-8"
                       >
                          <div className="w-24 h-24 rounded-full bg-gold-accent/10 flex items-center justify-center text-gold-accent">
                             <CheckCircle2 size={48} />
                          </div>
                          <div className="flex flex-col gap-4">
                             <h3 className="text-5xl font-serif italic text-coffee-brown leading-none">Message Sent.</h3>
                             <p className="text-muted-brown/60 text-lg italic">We'll respond to your inquiry within 24 hours.</p>
                          </div>
                          <button onClick={() => setFormState('idle')} className="text-[10px] uppercase tracking-widest font-bold text-gold-accent border-b border-gold-accent/20 pb-1">Send another message</button>
                       </motion.div>
                    )}
                 </AnimatePresence>
              </motion.div>
           </div>
        </div>
      </div>
    </div>
  )
}
