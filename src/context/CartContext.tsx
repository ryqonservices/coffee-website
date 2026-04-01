'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

export type CartItem = {
    id: string
    name: string
    price: number
    quantity: number
    image: string
    roast: string
}

type CartContextType = {
    cartItems: CartItem[]
    addToCart: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void
    removeFromCart: (id: string) => void
    updateQuantity: (id: string, delta: number) => void
    cartCount: number
    cartTotal: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [cartItems, setCartItems] = useState<CartItem[]>([])
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)
        const savedCart = localStorage.getItem('brewora_cart')
        if (savedCart) {
            try {
                setCartItems(JSON.parse(savedCart))
            } catch (e) {
                console.error("Failed to parse cart", e)
            }
        }
    }, [])

    useEffect(() => {
        if (isMounted) {
            localStorage.setItem('brewora_cart', JSON.stringify(cartItems))
        }
    }, [cartItems, isMounted])

    const addToCart = (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => {
        setCartItems(prev => {
            const existing = prev.find(i => i.id === item.id)
            if (existing) {
                return prev.map(i =>
                    i.id === item.id
                        ? { ...i, quantity: i.quantity + (item.quantity || 1) }
                        : i
                )
            }
            return [...prev, { ...item, quantity: item.quantity || 1 }]
        })
    }

    const removeFromCart = (id: string) => {
        setCartItems(prev => prev.filter(i => i.id !== id))
    }

    const updateQuantity = (id: string, delta: number) => {
        setCartItems(prev => prev.map(i => {
            if (i.id === id) {
                const newQuantity = Math.max(1, i.quantity + delta)
                return { ...i, quantity: newQuantity }
            }
            return i
        }))
    }

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0)
    const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            cartCount,
            cartTotal
        }}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext)
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider')
    }
    return context
}
