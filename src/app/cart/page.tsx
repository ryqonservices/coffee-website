'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const CartPage = () => {
    // Mock cart data
    const [cartItems, setCartItems] = useState([
        {
            id: 'morning-hustle',
            name: 'Morning Hustle',
            price: 499,
            quantity: 1,
            image: '/image/WhatsApp Image 2026-03-30 at 11.12.09 PM.jpeg',
            roast: 'Dark'
        },
        {
            id: 'slow-sunday',
            name: 'Slow Sunday',
            price: 399,
            quantity: 2,
            image: '/image/WhatsApp Image 2026-03-30 at 11.12.09 PM (1).jpeg',
            roast: 'Medium'
        }
    ])

    const updateQuantity = (id: string, delta: number) => {
        setCartItems(items => items.map(item => 
            item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
        ))
    }

    const removeItem = (id: string) => {
        setCartItems(items => items.filter(item => item.id !== id))
    }

    const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)

    if (cartItems.length === 0) {
        return (
            <div className="bg-warm-beige min-h-screen pt-48 px-6 flex flex-col items-center justify-center text-center pb-32">
                 <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col gap-12"
                 >
                    <div className="w-32 h-32 bg-coffee-brown/5 rounded-full flex items-center justify-center mx-auto text-coffee-brown/20">
                        <ShoppingBag size={48} strokeWidth={1} />
                    </div>
                    <div className="flex flex-col gap-6">
                        <h1 className="text-4xl md:text-6xl font-serif italic text-coffee-brown leading-none">Your Ritual Is Empty.</h1>
                        <p className="text-muted-brown/60 text-lg italic max-w-sm mx-auto">Your basket is waiting for its first bean. Begin your journey in the collection.</p>
                    </div>
                    <Link href="/shop" className="mx-auto">
                        <button className="premium-button">Browse Collection</button>
                    </Link>
                 </motion.div>
            </div>
        )
    }

    return (
        <div className="bg-warm-beige min-h-screen pt-32 md:pt-48 px-6 pb-32">
            <div className="container-custom">
                <header className="mb-24 flex flex-col gap-8 md:flex-row md:items-end md:justify-between border-b border-coffee-brown/5 pb-16">
                    <div className="flex flex-col gap-4">
                        <span className="text-gold-accent font-bold tracking-[0.4em] uppercase text-[10px]">Your Selection</span>
                        <h1 className="text-6xl md:text-8xl font-serif tracking-tighter italic leading-none">Bag of Rituals.</h1>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-coffee-brown/30 italic">{cartItems.length} Blends Selected</span>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
                    {/* Items List */}
                    <div className="lg:col-span-8 flex flex-col gap-12">
                        <AnimatePresence mode="popLayout">
                            {cartItems.map((item) => (
                                <motion.div 
                                    key={item.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="flex flex-col md:flex-row gap-10 p-8 bg-[#FDFBF7] shadow-sm border border-coffee-brown/5 group hover:border-gold-accent/20 transition-all duration-700"
                                >
                                    <div className="aspect-[4/5] md:w-48 bg-coffee-brown overflow-hidden rounded-sm relative">
                                        <img src={item.image} className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-[2s]" />
                                        <div className="absolute inset-0 bg-rich-black/10 group-hover:bg-transparent transition-colors duration-1000" />
                                    </div>
                                    
                                    <div className="flex-1 flex flex-col justify-between py-2">
                                        <div className="flex justify-between items-start">
                                            <div className="flex flex-col gap-2">
                                                <span className="text-gold-accent font-bold tracking-[0.3em] uppercase text-[9px]">{item.roast} Roast</span>
                                                <h3 className="text-3xl font-serif italic text-coffee-brown leading-none">{item.name}</h3>
                                            </div>
                                            <button onClick={() => removeItem(item.id)} className="text-coffee-brown/20 hover:text-red-500 transition-colors">
                                                <Trash2 size={18} strokeWidth={1.5} />
                                            </button>
                                        </div>
                                        
                                        <div className="flex justify-between items-end mt-12">
                                            <div className="flex items-center gap-6 border border-coffee-brown/5 px-6 py-3 rounded-full bg-warm-beige/30">
                                                <button onClick={() => updateQuantity(item.id, -1)} className="hover:text-gold-accent transition-colors"><Minus size={14} /></button>
                                                <span className="text-sm font-bold min-w-[20px] text-center">{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, 1)} className="hover:text-gold-accent transition-colors"><Plus size={14} /></button>
                                            </div>
                                            <div className="flex flex-col items-end gap-1">
                                                <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-coffee-brown/30">Subtotal</span>
                                                <span className="text-2xl font-serif italic text-coffee-brown">₹{item.price * item.quantity}</span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Summary Sidebar */}
                    <div className="lg:col-span-4 lg:sticky lg:top-48">
                        <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-[#2C1F1A] text-warm-beige p-12 md:p-16 rounded-sm shadow-2xl flex flex-col gap-12"
                        >
                            <h2 className="text-3xl font-serif italic border-b border-warm-beige/10 pb-8">Order Summary</h2>
                            
                            <div className="flex flex-col gap-6">
                                <div className="flex justify-between items-center">
                                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-warm-beige/40">Subtotal</span>
                                    <span className="text-xl font-serif italic">₹{total}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-warm-beige/40">Shipping</span>
                                    <span className="text-xl font-serif italic">{total >= 499 ? 'Complimentary' : '₹99'}</span>
                                </div>
                                <div className="w-full h-[1px] bg-warm-beige/10" />
                                <div className="flex justify-between items-center">
                                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold-accent">Total (Incl. Taxes)</span>
                                    <span className="text-4xl font-serif italic text-gold-accent">₹{total >= 499 ? total : total + 99}</span>
                                </div>
                            </div>

                            <p className="text-[11px] text-warm-beige/30 italic leading-relaxed">By proceeding, you agree to our terms. Each roast is prepared individually for your ritual.</p>

                            <button className="premium-button !bg-warm-beige !text-rich-black hover:!bg-gold-accent transition-colors duration-700 w-full flex items-center justify-center gap-6 group">
                                Checkout Securely <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-700" />
                            </button>

                            <div className="flex items-center justify-center gap-6 pt-4 grayscale opacity-30">
                                <span className="text-[8px] font-bold tracking-widest uppercase">Razorpay</span>
                                <span className="text-[8px] font-bold tracking-widest uppercase">UPI</span>
                                <span className="text-[8px] font-bold tracking-widest uppercase">Visa</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CartPage
