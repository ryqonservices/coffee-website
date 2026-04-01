'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Globe } from 'lucide-react'

export default function SignupPage() {
  return (
    <div className="bg-obsidian min-h-screen pt-32 md:pt-48 px-6 pb-48 flex items-center justify-center relative overflow-hidden">
      
      {/* Ambient background glow to create something for the glass to blur */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gold-accent/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-amber-900/20 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="w-full max-w-xl bg-[#FAF7F2]/[0.02] backdrop-blur-2xl p-10 md:p-20 rounded-[2.5rem] shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] border border-white/[0.05] relative overflow-hidden z-10 group">
        
        {/* Subtle inner highlight */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-12"
        >
           <header className="flex flex-col gap-5 text-center px-4">
              <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-gold-accent">Join The Circle</span>
              <h1 className="text-4xl md:text-5xl font-serif italic text-warm-beige leading-tight tracking-tight">Begin Your Ritual.</h1>
           </header>

           <form className="flex flex-col gap-10">
              <div className="flex flex-col gap-6">
                 <div className="relative group/input">
                    <input type="text" placeholder="Full Name" className="w-full bg-[#FAF7F2]/5 border border-white/[0.05] rounded-3xl py-6 px-8 text-base italic font-medium text-warm-beige placeholder:text-warm-beige/30 focus:outline-none focus:border-gold-accent/50 focus:bg-[#FAF7F2]/10 transition-all duration-500" />
                 </div>
                 <div className="relative group/input">
                    <input type="email" placeholder="Email Address" className="w-full bg-[#FAF7F2]/5 border border-white/[0.05] rounded-3xl py-6 px-8 text-base italic font-medium text-warm-beige placeholder:text-warm-beige/30 focus:outline-none focus:border-gold-accent/50 focus:bg-[#FAF7F2]/10 transition-all duration-500" />
                 </div>
                 
                 <div className="relative group/input">
                    <input type="password" placeholder="Password" className="w-full bg-[#FAF7F2]/5 border border-white/[0.05] rounded-3xl py-6 px-8 text-base italic font-medium text-warm-beige placeholder:text-warm-beige/30 focus:outline-none focus:border-gold-accent/50 focus:bg-[#FAF7F2]/10 transition-all duration-500" />
                 </div>
              </div>

              <button type="button" className="premium-button w-full flex items-center justify-center gap-6 mt-2 py-6 rounded-3xl text-sm border">
                 Join Brewora <ArrowRight size={18} />
              </button>
           </form>

           <div className="relative flex items-center py-2">
               <div className="flex-grow border-t border-white/[0.02]"></div>
               <span className="shrink-0 px-6 text-[9px] uppercase tracking-[0.3em] font-bold text-warm-beige/30">Or</span>
               <div className="flex-grow border-t border-white/[0.02]"></div>
           </div>

           <button type="button" className="flex items-center justify-center gap-4 py-5 px-6 border border-white/[0.05] hover:border-white/20 hover:bg-white/[0.02] rounded-2xl transition-all duration-500 w-full group">
               <Globe size={16} className="text-warm-beige/40 group-hover:text-warm-beige transition-colors" />
               <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-warm-beige/60 group-hover:text-warm-beige transition-colors">Register with Google</span>
           </button>

           <div className="text-center mt-2">
               <span className="text-[10px] font-bold text-warm-beige/30 uppercase tracking-[0.2em]">
                  Already a Ritualist? <Link href="/login" className="text-gold-accent hover:text-warm-beige transition-colors ml-2 border-b border-transparent hover:border-warm-beige/30 pb-1">Sign In</Link>
               </span>
           </div>
        </motion.div>
      </div>
    </div>
  )
}
