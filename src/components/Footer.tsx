'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Globe, Mail, Phone } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-coffee-brown text-warm-beige py-24 md:py-32 px-6 overflow-hidden border-t border-warm-beige/5">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24 mb-32">
          {/* Logo & Info */}
          <div className="md:col-span-5 flex flex-col gap-10">
            <Link href="/" className="text-4xl md:text-5xl font-serif font-black tracking-tighter italic">
              BREWORA.
            </Link>
            <p className="text-lg md:text-xl font-medium leading-relaxed max-w-sm text-warm-beige/50 italic">
              Crafting soulful rituals for those who appreciate the slower side of life.
            </p>
            <div className="flex gap-6">
                {[Globe, Mail, Phone].map((Icon, i) => (
                    <Link key={i} href="#" className="w-12 h-12 border border-warm-beige/10 rounded-full flex items-center justify-center hover:bg-gold-accent hover:border-gold-accent hover:text-rich-black transition-all duration-500">
                        <Icon size={18} />
                    </Link>
                ))}
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-3 flex flex-col gap-10">
            <h3 className="text-[10px] uppercase tracking-[0.5em] font-bold text-warm-beige/30">Explore</h3>
            <ul className="flex flex-col gap-6">
              {['Shop All', 'Our Story', 'Wholesale', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    href={`/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-2xl font-serif italic hover:text-gold-accent transition-all duration-500 flex items-center gap-2 group"
                  >
                    {item}
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4 flex flex-col gap-10">
            <h3 className="text-[10px] uppercase tracking-[0.5em] font-bold text-warm-beige/30">Newsletter</h3>
            <p className="text-sm font-medium text-warm-beige/50 leading-relaxed">Join our ritual for seasonal updates and exclusive early access to our rarest roasts.</p>
            <div className="relative group w-full">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-transparent border-b border-warm-beige/10 py-6 text-xl italic font-serif focus:outline-none focus:border-gold-accent transition-all duration-700 placeholder:text-warm-beige/10" 
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-gold-accent font-bold tracking-widest uppercase text-[10px] hover:translate-x-2 transition-transform duration-500">Subscribe</button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-warm-beige/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-warm-beige/20">
            © {currentYear} Brewora Studio. All Rights Reserved.
          </p>
          <div className="flex gap-12 text-[10px] uppercase tracking-[0.4em] font-bold text-warm-beige/20">
            <Link href="/privacy" className="hover:text-gold-accent transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold-accent transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
