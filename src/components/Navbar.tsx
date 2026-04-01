'use client'

import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ShoppingBag, Search, User } from 'lucide-react'
import { useCart } from '@/context/CartContext'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const { cartCount } = useCart()
  const pathname = usePathname()

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50)
  })

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: 'About', href: '/about' },
    { name: 'Subscription', href: '/subscription' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <motion.nav
      layout
      className={`
        fixed top-0 left-0 right-0 z-[100] transition-all duration-700 flex justify-center w-full
        ${scrolled
          ? 'bg-[#FAF7F2]/90 backdrop-blur-md border-b border-coffee-brown/5 shadow-sm py-4'
          : 'bg-transparent py-8'
        }
      `}
    >
      <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between px-8 md:px-12 lg:px-16">
        {/* Left: Logo */}
        <Link href="/" className="flex-1 flex items-center">
          <span className={`font-serif tracking-[0.2em] font-medium text-2xl lg:text-3xl uppercase transition-colors duration-700 ${scrolled ? 'text-coffee-brown' : 'text-[#FAF7F2]'}`}>
            Brewora
          </span>
        </Link>

        {/* Center: Navigation Links */}
        <div className="hidden lg:flex flex-[2] justify-center items-center gap-10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href

            return (
              <Link href={link.href} key={link.name} className="relative group overflow-hidden py-2">
                <span 
                  className={`font-sans font-medium tracking-wider text-sm transition-colors duration-500 
                    ${isActive 
                      ? (scrolled ? 'text-coffee-brown' : 'text-[#FAF7F2]') 
                      : (scrolled ? 'text-coffee-brown/70 group-hover:text-coffee-brown' : 'text-[#FAF7F2]/70 group-hover:text-[#FAF7F2]')
                    }
                  `}
                >
                  {link.name}
                </span>
                <div className="absolute flex justify-center bottom-0 left-0 w-full">
                  <div 
                    className={`h-[1.5px] transition-all duration-500 ease-out 
                      ${scrolled ? 'bg-coffee-brown' : 'bg-[#FAF7F2]'} 
                      ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}
                    `} 
                  />
                </div>
              </Link>
            )
          })}
        </div>

        {/* Right: Icons + CTA */}
        <div className="flex-1 flex justify-end items-center gap-6 md:gap-8">
          <div className="flex items-center gap-6">
            <button className={`transition-colors hover:scale-110 duration-500 ${scrolled ? 'text-coffee-brown/70 hover:text-coffee-brown' : 'text-[#FAF7F2]/70 hover:text-[#FAF7F2]'}`}>
              <Search size={22} strokeWidth={1.5} />
            </button>
            <Link href="/login" className={`hidden sm:block transition-colors hover:scale-110 duration-500 ${scrolled ? 'text-coffee-brown/70 hover:text-coffee-brown' : 'text-[#FAF7F2]/70 hover:text-[#FAF7F2]'}`}>
              <User size={22} strokeWidth={1.5} />
            </Link>
            <Link href="/cart" className={`relative group transition-colors hover:scale-110 duration-500 ${scrolled ? 'text-coffee-brown/70 hover:text-coffee-brown' : 'text-[#FAF7F2]/70 hover:text-[#FAF7F2]'}`}>
              <ShoppingBag size={22} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className={`absolute -top-1.5 -right-1.5 text-[9px] w-[18px] h-[18px] rounded-full flex items-center justify-center font-bold ${scrolled ? 'bg-coffee-brown text-warm-beige' : 'bg-[#FAF7F2] text-coffee-brown'}`}>
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          <Link href="/shop" className="hidden sm:block">
            <button className={`px-8 py-3 rounded-full font-sans font-semibold tracking-wide text-sm transition-colors duration-500 border ${scrolled ? 'bg-[#EBE5D9] border-[#EBE5D9] text-coffee-brown hover:bg-coffee-brown hover:border-coffee-brown hover:text-[#FAF7F2]' : 'bg-[#FAF7F2] border-[#FAF7F2] text-coffee-brown hover:bg-transparent hover:text-[#FAF7F2]'}`}>
              Shop Now
            </button>
          </Link>
        </div>
      </div>
    </motion.nav>
  )
}

export { Navbar }
