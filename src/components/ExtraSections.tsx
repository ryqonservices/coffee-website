'use client'

import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const HowItWorks = () => {
    const steps = [
        { title: "Select Your Blend", desc: "Choose from our curated seasonal roasts, each with a unique ritual profile.", icon: "01" },
        { title: "Ethical Sourcing", desc: "Direct relationships with high-altitude estates, paying 30% above fair trade.", icon: "02" },
        { title: "Precision Roasting", desc: "Micro-batch roasted to preserve the delicate aromatic compounds.", icon: "03" },
        { title: "Quality Cupping", desc: "Every batch is sensory-tested in our labs for perfect consistency.", icon: "04" },
        { title: "Artisan Delivery", desc: "Shipped within hours of roasting to ensure peak volatile oil retention.", icon: "05" },
        { title: "Bespoke Ritual", desc: "Receive tailored brewing guides unique to your selected roast profile.", icon: "06" },
    ]

    return (
        <section id="process" className="bg-coffee-brown text-warm-beige py-12 md:py-16 overflow-hidden relative border-b border-warm-beige/5">
            <div className="container-custom px-6 relative z-10">
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-10 border-b border-warm-beige/10 pb-4">
                        <div className="flex flex-col gap-6 max-w-2xl">
                            <motion.span
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                className="text-gold-accent font-bold tracking-[0.4em] uppercase text-xs"
                            >
                                The Process
                            </motion.span>
                            <h2 className="text-7xl md:text-9xl font-serif italic leading-none">Modern <br /> Craftsmanship</h2>
                        </div>
                        <p className="text-warm-beige/40 text-xl italic leading-relaxed max-w-sm mb-4">
                            A seamless journey from our farms directly to your morning ritual.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12 md:gap-y-16">
                        {steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: i % 3 === 0 ? -100 : i % 3 === 1 ? 0 : 100, y: i % 3 === 1 ? 50 : 0 }}
                                whileInView={{ opacity: 1, x: 0, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 1.2, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                                className="group flex flex-col gap-10 hover:-translate-y-4 transition-all duration-700"
                            >
                                <div className="flex items-center gap-6">
                                    <span className="text-5xl font-serif italic text-gold-accent select-none">{step.icon}</span>
                                    <div className="h-[1px] flex-1 bg-gold-accent/10 group-hover:bg-gold-accent transition-colors duration-1000" />
                                </div>
                                <div className="flex flex-col gap-6">
                                    <h3 className="text-3xl font-serif italic group-hover:text-gold-accent transition-colors duration-700">{step.title}</h3>
                                    <p className="text-warm-beige/60 text-lg font-medium italic leading-relaxed">{step.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Background Decor */}
            <div className="absolute -bottom-24 -right-24 w-[800px] h-[800px] bg-gold-accent opacity-[0.02] blur-[200px] rounded-full" />
        </section>
    )
}

const ExperienceSection = () => {
    const [active, setActive] = useState(0)
    const experiences = [
        { name: "The Harvest", desc: "Sourcing only the top 1% of Arabica beans from the shade-grown estates.", img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=2670&auto=format&fit=crop" },
        { name: "The Sensory Lab", desc: "Meticulous sensory analysis of every micro-batch for quality assurance.", img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=2670&auto=format&fit=crop" },
        { name: "The Ritual Bottle", desc: "Unique vacuum-sealed aesthetic that preserves aromatic intensity.", img: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=2667&auto=format&fit=crop" }
    ]

    return (
        <section className="bg-warm-beige py-12 md:py-24 relative overflow-hidden">
            <div className="container-custom px-6 relative z-10 flex flex-col md:flex-row gap-24 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -150 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full md:w-1/2 flex flex-col gap-16"
                >
                    <div className="flex flex-col gap-6">
                        <span className="text-xs tracking-[0.5em] uppercase font-bold text-gold-accent">The Journey</span>
                        <h2 className="text-7xl md:text-9xl font-serif italic tracking-tighter leading-none text-coffee-brown">Seed To Sip</h2>
                    </div>

                    <div className="flex flex-col gap-2">
                        {experiences.map((exp, i) => (
                            <div
                                key={i}
                                onMouseEnter={() => setActive(i)}
                                className={`cursor-pointer group py-4 border-b border-coffee-brown/5 flex items-center justify-between transition-all duration-700 ${active === i ? 'pl-8' : ''}`}
                            >
                                <span className={`text-4xl md:text-6xl font-serif transition-all duration-700 ${active === i ? 'text-coffee-brown' : 'text-coffee-brown/20 uppercase tracking-widest text-2xl md:text-3xl'}`}>
                                    {exp.name}
                                </span>
                                {active === i && (
                                    <motion.div layoutId="arrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                        <span className="text-gold-accent font-serif text-2xl italic">→</span>
                                    </motion.div>
                                )}
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 200 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full md:w-1/2 aspect-[4/5] relative overflow-hidden shadow-2xl rounded-[40px]"
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-0 w-full h-full"
                        >
                            <img
                                src={experiences[active].img}
                                alt={experiences[active].name}
                                className="w-full h-full object-cover brightness-90 scale-110"
                            />
                        </motion.div>
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    )
}

const Testimonials = () => {
    const reviews = [
        { text: "Sophisticated roast. The Morning Hustle is my new sanctuary and the quality is unmatched.", author: "Rahul K", company: "Architect", initial: "R" },
        { text: "Consistency is everything. Brewora delivers perfection repeatedly with every micro-batch.", author: "Anjali M", company: "Designer", initial: "A" },
        { text: "A premium ritual for the modern home. Unmatched quality and incredible delivery speed.", author: "Arjun P", company: "Founder", initial: "A" }
    ]

    return (
        <section className="bg-warm-beige py-32 md:py-64 overflow-hidden border-t border-coffee-brown/5">
            <div className="container-custom px-6 text-center mb-24 md:mb-40 flex flex-col gap-6">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-gold-accent font-bold tracking-[0.4em] uppercase text-[10px]"
                >
                    Voices of Brewora
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-7xl md:text-9xl font-serif italic text-coffee-brown leading-none"
                >
                    Loved by Ritualists
                </motion.h2>
            </div>

            <div className="container-custom px-6">
                <motion.div
                    initial={{ opacity: 0, x: -150 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16"
                >
                    {reviews.map((rev, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -80 : 80 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 1.5, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className="group flex flex-col items-center text-center gap-10 p-12 bg-transparent relative"
                        >
                            {/* Decorative Line */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-gold-accent/20" />

                            <div className="w-20 h-20 rounded-full border border-gold-accent/30 flex items-center justify-center bg-coffee-brown text-warm-beige text-2xl font-serif italic mb-6 relative z-10 group-hover:scale-110 transition-transform duration-700">
                                {rev.initial}
                            </div>

                            <div className="flex flex-col gap-8 relative z-10">
                                <div className="flex justify-center gap-1 opacity-40 group-hover:opacity-100 transition-opacity">
                                    {[...Array(5)].map((_, j) => (
                                        <div key={j} className="w-1.5 h-1.5 bg-gold-accent rounded-full" />
                                    ))}
                                </div>
                                <p className="text-2xl md:text-3xl font-serif italic leading-relaxed text-coffee-brown/80 group-hover:text-coffee-brown transition-colors">“{rev.text}”</p>
                            </div>

                            <div className="flex flex-col gap-1 mt-auto">
                                <span className="text-sm font-bold tracking-widest uppercase text-coffee-brown">{rev.author}</span>
                                <span className="text-[10px] uppercase tracking-[0.2em] font-black text-gold-accent">{rev.company}</span>
                            </div>

                            {/* Corner Accents */}
                            <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold-accent/10 opacity-0 group-hover:opacity-100 transition-all duration-700 -translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0" />
                            <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold-accent/10 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-x-4 translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0" />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}

const PressBar = () => {
    const logos = ["VOGUE", "FORBES", "GQ", "Wired", "Monocle"]
    return (
        <section className="bg-warm-beige py-24 border-y border-coffee-brown/5 overflow-hidden">
            <div className="container-custom px-6 flex flex-wrap justify-center md:justify-between items-center gap-16 md:gap-24 opacity-40 hover:opacity-100 transition-opacity duration-1000">
                {logos.map((logo, i) => (
                    <span key={i} className="text-2xl md:text-4xl font-serif font-black italic tracking-tighter select-none">{logo}</span>
                ))}
            </div>
        </section>
    )
}

const FAQ = () => {
    const faqs = [
        { q: "Freshness Guaranteed?", a: "Each ritual begins within 48 hours of roasting. We priority ship to ensure the volatile oils remain at their peak." },
        { q: "Sustainable Sourcing?", a: "We maintain direct relationships with farmers in high-altitude regions, paying 30% above fair trade minimums." },
        { q: "Subscription Flexibility?", a: "Pause, skip, or cancel your ritual at any time. Our concierge dashboard gives you complete control over your coffee delivery schedule." },
        { q: "Brewing Guidance?", a: "Every bag arrives with a bespoke ritual guide tailored to that specific roast's development profile." }
    ]

    const [open, setOpen] = useState<number | null>(null)

    return (
        <section className="bg-coffee-brown text-warm-beige py-24 md:py-48 overflow-hidden">
            <div className="container-custom px-6 md:px-32">
                <div className="max-w-4xl mx-auto flex flex-col gap-16">
                    <div className="flex flex-col gap-6 items-center text-center">
                        <span className="text-gold-accent font-bold tracking-[0.4em] uppercase text-[10px]">Common Objections</span>
                        <h2 className="text-6xl md:text-8xl font-serif italic">Your Questions, Answered.</h2>
                    </div>

                    <div className="flex flex-col border-t border-warm-beige/10">
                        {faqs.map((f, i) => (
                            <div key={i} className="border-b border-warm-beige/10">
                                <button
                                    onClick={() => setOpen(open === i ? null : i)}
                                    className="w-full py-10 flex items-center justify-between group"
                                >
                                    <span className="text-2xl md:text-3xl font-serif italic group-hover:text-gold-accent transition-colors duration-700">{f.q}</span>
                                    <motion.span
                                        animate={{ rotate: open === i ? 45 : 0 }}
                                        className="text-4xl font-serif text-gold-accent"
                                    >+</motion.span>
                                </button>
                                <AnimatePresence>
                                    {open === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                                            className="overflow-hidden"
                                        >
                                            <p className="pb-10 text-xl text-warm-beige/50 italic leading-relaxed max-w-2xl">{f.a}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export { HowItWorks, ExperienceSection, Testimonials, PressBar, FAQ }
