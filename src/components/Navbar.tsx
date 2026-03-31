'use client'

import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import Link from 'next/link'
import { useState, useRef } from 'react'
import { ShoppingBag, Menu, X, Search, Globe } from 'lucide-react'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50)
  })

  const navLinks = [
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'Shop', href: '/shop' },
    { name: 'Process', href: '#process' },
    { name: 'Journal', href: '/journal' },
  ]

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-[100] flex justify-center pointer-events-none p-6 md:p-10 transition-all duration-700">
        <motion.nav
          layout
          className={`
            pointer-events-auto flex items-center justify-between transition-all duration-700 relative overflow-hidden
            ${scrolled 
              ? 'w-full md:w-[60%] max-w-4xl bg-rich-black/90 backdrop-blur-2xl rounded-full py-4 px-10 border border-gold-accent/20 shadow-[0_40px_100px_rgba(0,0,0,0.4)]' 
              : 'w-full max-w-[1440px] bg-warm-beige/40 backdrop-blur-md rounded-[32px] py-6 px-12 md:py-8 md:px-16 border border-coffee-brown/5 shadow-sm'
            }
          `}
        >
          {/* Eyebrow / Integrated Topbar (Hidden on Scrolled) */}
          <AnimatePresence>
            {!scrolled && (
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="absolute top-2 left-0 right-0 hidden md:flex justify-center"
                >
                    <span className="text-[7px] font-bold tracking-[0.6em] uppercase text-gold-accent opacity-40">
                        Artisanal Freshness • Shipped Direct • Ritualist Approved
                    </span>
                </motion.div>
            )}
          </AnimatePresence>

          {/* Left: Interactive Links */}
          <div className={`hidden lg:flex gap-12 items-center flex-1 transition-all duration-700 ${scrolled ? 'opacity-0 scale-90 w-0 pointer-events-none' : 'opacity-100 scale-100'}`}>
            {navLinks.slice(0, 2).map((link) => (
              <PremiumLink key={link.name} {...link} />
            ))}
          </div>

          {/* Center: Logo / The "Bridge" */}
          <Link href="/" className="relative z-50 group flex flex-col items-center">
            <motion.div layout className="flex flex-col items-center">
                <span className={`font-serif font-black italic tracking-tighter transition-all duration-700 ${scrolled ? 'text-2xl text-warm-beige' : 'text-3xl md:text-5xl text-coffee-brown'}`}>
                  BREWORA<span className="text-gold-accent">.</span>
                </span>
                <motion.div 
                    layout
                    className={`h-[1px] bg-gold-accent transition-all duration-700 mt-1 ${scrolled ? 'w-full opacity-60' : 'w-1/2 opacity-30 group-hover:w-full group-hover:opacity-100'}`} 
                />
            </motion.div>
          </Link>
          
          {/* Right: Actions + Mobile Trigger */}
          <div className="flex-1 flex items-center justify-end gap-6 md:gap-10">
            <div className={`hidden lg:flex gap-12 items-center mr-6 transition-all duration-700 ${scrolled ? 'opacity-0 scale-90 w-0 pointer-events-none' : 'opacity-100 scale-100'}`}>
              {navLinks.slice(2).map(link => (
                <PremiumLink key={link.name} {...link} />
              ))}
            </div>

            <div className={`flex items-center gap-6 md:gap-8 transition-colors duration-700 ${scrolled ? 'text-warm-beige' : 'text-coffee-brown'}`}>
                <button className="hidden sm:block hover:text-gold-accent transition-all duration-500 hover:rotate-12">
                   <Search size={20} strokeWidth={1.5} />
                </button>
                <Link href="/cart" className="relative group">
                    <ShoppingBag size={22} strokeWidth={1.5} className="group-hover:text-gold-accent transition-colors duration-500" />
                    <span className="absolute -top-1.5 -right-1.5 bg-gold-accent text-rich-black text-[7.5px] w-4 h-4 rounded-full flex items-center justify-center font-black">
                        0
                    </span>
                </Link>
                <button 
                  onClick={() => setMenuOpen(true)}
                  className={`p-2 transition-all duration-500 rounded-full ${scrolled ? 'bg-warm-beige/10 hover:bg-warm-beige/20' : 'bg-coffee-brown/5 hover:bg-coffee-brown/10'}`}
                >
                    <Menu size={24} strokeWidth={1} />
                </button>
            </div>
          </div>

          {/* Background Highlight (Scrolled Only) */}
          {scrolled && (
              <div className="absolute inset-0 bg-gradient-to-r from-gold-accent/5 via-transparent to-gold-accent/5 pointer-events-none" />
          )}
        </motion.nav>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, scale: 1, backdropFilter: "blur(40px)" }}
            exit={{ opacity: 0, scale: 0.9, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-rich-black/95 z-[150] flex flex-col p-12 md:p-24 justify-center"
          >
            <button 
              onClick={() => setMenuOpen(false)}
              className="absolute top-12 right-12 w-16 h-16 bg-warm-beige rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-700 group"
            >
              <X size={32} strokeWidth={1} className="text-rich-black group-hover:rotate-90 transition-transform duration-700" />
            </button>

            <div className="flex flex-col gap-8 md:gap-14">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-gold-accent font-bold tracking-[0.8em] uppercase text-[10px]"
              >
                Direct To Ritualist
              </motion.span>
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 50, rotateX: 45 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ delay: i * 0.1 + 0.3, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link 
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-6xl md:text-[10rem] font-serif font-black italic text-warm-beige/20 hover:text-warm-beige hover:pl-12 transition-all duration-700 block"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto flex flex-col md:flex-row justify-between items-end gap-12 border-t border-warm-beige/5 pt-12">
                <div className="flex flex-col gap-4">
                    <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-gold-accent">Rituals Online</span>
                    <div className="flex gap-12 text-warm-beige/40 font-bold uppercase text-xs tracking-widest">
                        <Link href="#" className="hover:text-warm-beige transition-colors">Instagram</Link>
                        <Link href="#" className="hover:text-warm-beige transition-colors">Journal</Link>
                        <Link href="#" className="hover:text-warm-beige transition-colors">World</Link>
                    </div>
                </div>
                <div className="hidden md:flex items-center gap-4 text-warm-beige/20">
                    <Globe size={16} />
                    <span className="text-[10px] font-bold tracking-[0.3em] uppercase">Global Coffee Exchange</span>
                </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

const PremiumLink = ({ name, href }: { name: string, href: string }) => (
  <Link 
    href={href}
    className="relative group py-2 overflow-hidden"
  >
    <div className="flex flex-col">
        <span className="text-[10px] font-medium tracking-[0.5em] uppercase text-coffee-brown/40 transition-all duration-700 group-hover:translate-y-[-120%]">
            {name}
        </span>
        <span className="absolute top-full left-0 text-[11px] font-serif italic text-gold-accent transition-all duration-700 group-hover:top-1/2 group-hover:-translate-y-1/2">
            {name}
        </span>
    </div>
    <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold-accent transition-all duration-700 group-hover:w-full" />
  </Link>
)

export { Navbar }
