'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'

const CartPage = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart()
    const shipping = cartTotal >= 499 ? 0 : 99
    const total = cartTotal + shipping

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
        visible: { 
            opacity: 1, 
            y: 0, 
            filter: 'blur(0px)',
            transition: { 
                type: 'spring', 
                damping: 25, 
                stiffness: 80 
            }
        } as any
    }

    if (cartItems.length === 0) {
        return (
            <div className="bg-obsidian min-h-screen pt-48 px-6 flex flex-col items-center justify-center text-center pb-32 overflow-hidden">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, filter: 'blur(20px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col gap-12"
                >
                    <motion.div 
                        initial={{ rotate: -10, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="w-32 h-32 bg-warm-beige/5 rounded-full flex items-center justify-center mx-auto text-warm-beige/20 shadow-2xl"
                    >
                        <ShoppingBag size={48} strokeWidth={1} />
                    </motion.div>
                    <div className="flex flex-col gap-6">
                        <motion.h1 
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3, duration: 1 }}
                            className="text-4xl md:text-6xl font-serif italic text-warm-beige leading-none text-center"
                        >
                            Your Ritual Is Empty.
                        </motion.h1>
                        <motion.p 
                             initial={{ y: 20, opacity: 0 }}
                             animate={{ y: 0, opacity: 1 }}
                             transition={{ delay: 0.5, duration: 1 }}
                             className="text-warm-beige/40 text-lg italic max-w-sm mx-auto"
                        >
                            Your basket is waiting for its first bean. Begin your journey in the collection.
                        </motion.p>
                    </div>
                    <motion.div
                         initial={{ y: 20, opacity: 0 }}
                         animate={{ y: 0, opacity: 1 }}
                         transition={{ delay: 0.7, duration: 1 }}
                         className="mx-auto"
                    >
                        <Link href="/shop">
                            <button className="premium-button">Browse Collection</button>
                        </Link>
                    </motion.div>
                </motion.div>
            </div>
        )
    }

    return (
        <div className="bg-obsidian min-h-screen pt-32 md:pt-48 px-6 md:px-24 pb-32">
            <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-[1440px] mx-auto"
            >
                <motion.header variants={itemVariants} className="mb-20 border-b border-warm-beige/10 pb-10">
                    <motion.h1 
                        className="text-5xl md:text-7xl font-serif tracking-tighter italic leading-none"
                    >
                        Bag of Rituals.
                    </motion.h1>
                </motion.header>

                <div className="flex flex-col lg:flex-row gap-20 items-start">
                    {/* Item List Side */}
                    <div className="lg:w-[65%] flex flex-col gap-10 w-full">
                        <AnimatePresence mode="popLayout" initial={false}>
                            {cartItems.map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    layout
                                    variants={itemVariants}
                                    initial="hidden"
                                    animate="visible"
                                    exit={{ opacity: 0, scale: 0.9, filter: 'blur(15px)', transition: { duration: 0.4 } }}
                                    className="flex flex-col md:flex-row items-center gap-10 group relative"
                                >
                                    {/* Product Visual */}
                                    <motion.div 
                                        className="w-full md:w-52 aspect-[4/5] bg-coffee-brown overflow-hidden relative shrink-0 shadow-2xl rounded-sm"
                                        whileHover={{ scale: 1.02 }}
                                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                    >
                                        <img src={item.image} className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.5s]" alt={item.name} />
                                    </motion.div>

                                    {/* Product Info */}
                                    <div className="flex-1 flex flex-col md:flex-row justify-between w-full items-start md:items-center">
                                        <div className="flex flex-col gap-3">
                                            <motion.span 
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ delay: 0.2 + (index * 0.1) }}
                                                className="text-gold-accent font-bold tracking-[0.4em] uppercase text-[9px] mb-1"
                                            >
                                                {item.roast} Roast
                                            </motion.span>
                                            <motion.h3 
                                                className="text-3xl md:text-4xl font-serif italic text-warm-beige leading-none mb-1"
                                            >
                                                {item.name}
                                            </motion.h3>
                                            <p className="text-warm-beige/30 text-xs italic">Premium Ritual Blend</p>
                                        </div>

                                        <div className="flex items-center gap-12 mt-8 md:mt-0 w-full md:w-auto justify-between md:justify-end">
                                            <div className="flex items-center gap-6 border-b border-warm-beige/10 pb-2 px-1">
                                                <button onClick={() => updateQuantity(item.id, -1)} className="text-warm-beige/40 hover:text-gold-accent transition-colors"><Minus size={14} /></button>
                                                <span className="text-sm font-bold min-w-[20px] text-center font-sans tracking-widest">{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, 1)} className="text-warm-beige/40 hover:text-gold-accent transition-colors"><Plus size={14} /></button>
                                            </div>

                                            <div className="flex flex-col items-end min-w-[120px]">
                                                <motion.span 
                                                    key={item.quantity}
                                                    initial={{ y: 5, opacity: 0 }}
                                                    animate={{ y: 0, opacity: 1 }}
                                                    className="text-2xl font-serif italic text-warm-beige"
                                                >
                                                    ₹{item.price * item.quantity}
                                                </motion.span>
                                                <button onClick={() => removeFromCart(item.id)} className="text-[9px] uppercase tracking-widest text-warm-beige/20 hover:text-red-400 transition-colors mt-2">Remove Item</button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Summary Side */}
                    <div className="lg:w-[35%] w-full sticky top-40">
                        <motion.div
                            variants={itemVariants}
                            className="bg-muted-brown/10 backdrop-blur-xl border border-warm-beige/5 p-12 flex flex-col gap-10 rounded-sm shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]"
                        >
                            <h2 className="text-2xl font-serif italic text-warm-beige border-b border-warm-beige/5 pb-4">Order Summary</h2>

                            <div className="flex flex-col gap-6">
                                <div className="flex justify-between items-center overflow-hidden">
                                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-warm-beige/40">Subtotal</span>
                                    <motion.span 
                                        key={cartTotal}
                                        initial={{ y: 10, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        className="text-lg font-serif italic text-warm-beige"
                                    >
                                        ₹{cartTotal}
                                    </motion.span>
                                </div>
                                <div className="flex justify-between items-center text-warm-beige/40">
                                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Shipping</span>
                                    <span className="text-lg font-serif italic text-gold-accent">
                                        {shipping === 0 ? 'Complimentary' : `₹${shipping}`}
                                    </span>
                                </div>
                                
                                <div className="w-full h-[1px] bg-warm-beige/10 my-2" />
                                
                                <div className="flex justify-between items-end">
                                    <div className="flex flex-col gap-1">
                                        <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-warm-beige">Grand Total</span>
                                        <span className="text-[8px] uppercase tracking-widest text-warm-beige/20 italic">Inc. all taxes</span>
                                    </div>
                                    <motion.span 
                                        key={total}
                                        initial={{ scale: 1.1, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="text-5xl font-serif italic text-gold-accent leading-none"
                                    >
                                        ₹{total}
                                    </motion.span>
                                </div>
                            </div>

                            <Link href="/checkout" className="w-full mt-4">
                                <motion.button 
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="premium-button w-full flex items-center justify-center gap-4 group py-6 text-[11px]"
                                >
                                    <span>Proceed to Checkout</span>
                                    <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-700 ease-[0.16,1,0.3,1]" />
                                </motion.button>
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

export default CartPage
