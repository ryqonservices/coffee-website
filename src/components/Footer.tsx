'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Globe, Mail, Phone } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-[#0D0B08] text-warm-beige py-24 md:py-32 px-6 overflow-hidden border-t border-warm-beige/5 mt-24 md:mt-40">
      <div className="container-custom">
        <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24 mb-32"
        >
          {/* Logo & Info */}
          <div className="md:col-span-5 flex flex-col gap-10 text-center md:text-left">
            <Link href="/" className="text-5xl md:text-7xl font-serif tracking-tighter italic leading-none">
              BREWORA.
            </Link>
            <p className="text-lg md:text-xl font-medium leading-relaxed max-w-sm mx-auto md:mx-0 text-warm-beige/40 italic">
              Crafting soulful rituals for those who appreciate the slower side of life.
            </p>
            <div className="flex gap-6 justify-center md:justify-start">
                {[
                  { Icon: Globe, href: "https://brewora.com" },
                  { Icon: Mail, href: "mailto:hello@brewora.com" },
                  { Icon: Phone, href: "tel:+1234567890" }
                ].map(({ Icon, href }, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ scale: 1.1, y: -5 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <Link href={href} className="w-14 h-14 border border-warm-beige/10 rounded-full flex items-center justify-center hover:bg-gold-accent hover:border-gold-accent hover:text-rich-black transition-all duration-700 bg-obsidian/40 backdrop-blur-xl">
                            <Icon size={20} strokeWidth={1.5} />
                        </Link>
                    </motion.div>
                ))}
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-3 flex flex-col gap-10">
            <h3 className="text-[10px] uppercase tracking-[0.5em] font-bold text-warm-beige/20">Explore ritual</h3>
            <ul className="flex flex-col gap-8">
              {[
                { name: 'Shop All', path: '/shop' },
                { name: 'Our Story', path: '/about' },
                { name: 'Wholesale', path: '/subscription' },
                { name: 'Contact', path: '/contact' }
              ].map((item, i) => (
                <motion.li 
                    key={item.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (i * 0.1), duration: 0.8 }}
                >
                  <Link 
                    href={item.path}
                    className="text-3xl font-serif italic hover:text-gold-accent transition-all duration-700 flex items-center gap-4 group w-fit"
                  >
                    {item.name}
                    <ArrowUpRight size={18} className="opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-700 ease-[0.16,1,0.3,1]" />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4 flex flex-col gap-10">
            <h3 className="text-[10px] uppercase tracking-[0.5em] font-bold text-warm-beige/20">Newsletter ritual</h3>
            <p className="text-base font-medium text-warm-beige/40 leading-relaxed italic">Join our ritual for seasonal updates and exclusive access to our rarest roasts.</p>
            <form onSubmit={(e) => e.preventDefault()} className="relative group w-full">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-transparent border-b border-warm-beige/10 py-6 text-2xl italic font-serif focus:outline-none focus:border-gold-accent transition-all duration-1000 placeholder:text-warm-beige/10" 
              />
              <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 text-gold-accent font-bold tracking-widest uppercase text-[10px] hover:translate-x-3 transition-all duration-700">Subscribe Ceremony</button>
            </form>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-warm-beige/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-warm-beige/20">
            © {currentYear} Brewora Studio. All Rights Reserved.
          </p>
          <div className="flex gap-12 text-[10px] uppercase tracking-[0.4em] font-bold text-warm-beige/20">
            <Link href="/about" className="hover:text-gold-accent transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-gold-accent transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
