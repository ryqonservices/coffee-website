'use client'

import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import { Plus, Minus } from 'lucide-react'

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
        <section id="process" className="bg-obsidian py-24 md:py-40 overflow-hidden relative border-y border-gold-accent/5">
            {/* Ambient */}
            <div className="glow-orb w-[800px] h-[800px] bottom-0 right-0 opacity-15" />

            <div className="container-custom px-6 relative z-10">
                <div className="flex flex-col gap-16">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row justify-between items-end gap-10 pb-12 border-b border-gold-accent/10">
                        <div className="flex flex-col gap-6 max-w-2xl">
                            <div className="flex items-center gap-5">
                                <div className="gold-line" />
                                <span className="section-label">The Process</span>
                            </div>
                            <h2 className="text-6xl md:text-8xl font-serif italic leading-none text-warm-beige">
                                Modern<br />Craftsmanship
                            </h2>
                        </div>
                        <p className="text-warm-beige/35 text-xl font-serif italic leading-relaxed max-w-xs mb-2">
                            A seamless journey from our farms directly to your morning ritual.
                        </p>
                    </div>

                    {/* Steps grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gold-accent/8 border border-gold-accent/8 rounded-2xl overflow-hidden">
                        {steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ duration: 1, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                                className="group flex flex-col gap-8 p-10 md:p-12 bg-obsidian hover:bg-muted-brown/30 transition-colors duration-700 relative overflow-hidden"
                            >
                                {/* Step number */}
                                <div className="flex items-end justify-between">
                                    <span className="text-5xl md:text-6xl font-serif italic text-gold-accent/25 group-hover:text-gold-accent/60 transition-colors duration-700 leading-none select-none">
                                        {step.icon}
                                    </span>
                                    <div className="w-8 h-[1px] bg-gold-accent/20 group-hover:w-16 group-hover:bg-gold-accent transition-all duration-700" />
                                </div>

                                <div className="flex flex-col gap-3">
                                    <h3 className="text-2xl font-serif italic text-warm-beige group-hover:text-gold-light transition-colors duration-500">
                                        {step.title}
                                    </h3>
                                    <p className="text-warm-beige/40 text-sm leading-relaxed group-hover:text-warm-beige/60 transition-colors duration-700">
                                        {step.desc}
                                    </p>
                                </div>

                                {/* Bottom glow on hover */}
                                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-gold-accent to-amber-glow group-hover:w-full transition-all duration-1000 ease-out" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

const ExperienceSection = () => {
    const [active, setActive] = useState(0)
    const experiences = [
        { name: "The Harvest", desc: "Sourcing only the top 1% of Arabica beans from the shade-grown estates.", img: "/image/fresh-coffee-steams-wooden-table-close-up-generative-ai.jpg" },
        { name: "The Sensory Lab", desc: "Meticulous sensory analysis of every micro-batch for quality assurance.", img: "/image/delicious-coffee-beans-cup.jpg" },
        { name: "The Ritual Bottle", desc: "Unique vacuum-sealed aesthetic that preserves aromatic intensity.", img: "/image/cup-coffee-dry-cinnamon-with-coffee-beans-background-top-view.jpg" }
    ]

    return (
        <section className="bg-coffee-brown py-24 md:py-40 relative overflow-hidden">
            {/* Ambient */}
            <div className="glow-orb w-[700px] h-[700px] top-0 left-0 opacity-10" />

            <div className="container-custom px-6 relative z-10 flex flex-col md:flex-row gap-16 md:gap-28 items-center">
                {/* Left: Text */}
                <motion.div
                    initial={{ opacity: 0, x: -80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full md:w-1/2 flex flex-col gap-14"
                >
                    <div className="flex flex-col gap-6">
                        <div className="flex items-center gap-5">
                            <div className="gold-line" />
                            <span className="section-label">The Journey</span>
                        </div>
                        <h2 className="text-6xl md:text-8xl font-serif italic tracking-tight leading-none text-warm-beige">
                            Seed To Sip
                        </h2>
                    </div>

                    {/* Interactive list */}
                    <div className="flex flex-col">
                        {experiences.map((exp, i) => (
                            <div
                                key={i}
                                onMouseEnter={() => setActive(i)}
                                className={`cursor-pointer group py-6 border-b flex items-center justify-between transition-all duration-500 ${
                                    active === i
                                        ? 'border-gold-accent/30 pl-6'
                                        : 'border-warm-beige/5 pl-0'
                                }`}
                            >
                                <div className="flex flex-col gap-1">
                                    <span className={`font-serif italic transition-all duration-500 leading-none ${
                                        active === i
                                            ? 'text-3xl md:text-5xl text-warm-beige'
                                            : 'text-xl md:text-2xl text-warm-beige/25'
                                    }`}>
                                        {exp.name}
                                    </span>
                                    <AnimatePresence>
                                        {active === i && (
                                            <motion.p
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.4 }}
                                                className="text-warm-beige/45 text-sm leading-relaxed max-w-xs pt-2"
                                            >
                                                {exp.desc}
                                            </motion.p>
                                        )}
                                    </AnimatePresence>
                                </div>
                                <motion.span
                                    animate={{ opacity: active === i ? 1 : 0, x: active === i ? 0 : -10 }}
                                    className="text-gold-accent text-2xl font-serif italic shrink-0"
                                >
                                    →
                                </motion.span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Right: Image */}
                <motion.div
                    initial={{ opacity: 0, x: 80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full md:w-1/2 aspect-[4/5] relative overflow-hidden shadow-2xl rounded-3xl gold-border"
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active}
                            initial={{ opacity: 0, scale: 1.08 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.04 }}
                            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-0 w-full h-full"
                        >
                            <img
                                src={experiences[active].img}
                                alt={experiences[active].name}
                                className="w-full h-full object-cover brightness-75"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-transparent" />
                        </motion.div>
                    </AnimatePresence>

                    {/* Step indicator */}
                    <div className="absolute bottom-8 left-8 z-10 flex gap-2">
                        {experiences.map((_, i) => (
                            <div
                                key={i}
                                className={`h-[2px] rounded-full transition-all duration-700 ${
                                    active === i ? 'w-8 bg-gold-accent' : 'w-3 bg-warm-beige/20'
                                }`}
                            />
                        ))}
                    </div>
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
        <section className="bg-obsidian py-24 md:py-40 overflow-hidden border-t border-gold-accent/5">
            {/* Header */}
            <div className="container-custom px-6 text-center mb-20 md:mb-28 flex flex-col items-center gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-5"
                >
                    <div className="gold-line" />
                    <span className="section-label">Voices of Brewora</span>
                    <div className="gold-line" />
                </motion.div>
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="text-5xl md:text-7xl font-serif italic text-warm-beige leading-none"
                >
                    Loved by Ritualists
                </motion.h2>
            </div>

            <div className="container-custom px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gold-accent/8 border border-gold-accent/8 rounded-2xl overflow-hidden">
                    {reviews.map((rev, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 1.2, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                            className="group flex flex-col items-center text-center gap-8 p-12 md:p-14 bg-obsidian hover:bg-muted-brown/25 transition-colors duration-700 relative overflow-hidden"
                        >
                            {/* Avatar */}
                            <div className="w-16 h-16 rounded-full border border-gold-accent/30 flex items-center justify-center bg-coffee-brown text-warm-beige text-2xl font-serif italic group-hover:border-gold-accent group-hover:shadow-[0_0_20px_rgba(201,152,42,0.2)] transition-all duration-700">
                                {rev.initial}
                            </div>

                            {/* Stars */}
                            <div className="flex justify-center gap-1.5">
                                {[...Array(5)].map((_, j) => (
                                    <div key={j} className="w-1.5 h-1.5 bg-gold-accent rounded-full opacity-60 group-hover:opacity-100 transition-opacity" style={{ transitionDelay: `${j * 50}ms` }} />
                                ))}
                            </div>

                            {/* Quote */}
                            <p className="text-xl md:text-2xl font-serif italic leading-relaxed text-warm-beige/55 group-hover:text-warm-beige/80 transition-colors duration-700">
                                "{rev.text}"
                            </p>

                            {/* Author */}
                            <div className="flex flex-col gap-1 mt-auto">
                                <span className="text-xs font-semibold tracking-widest uppercase text-warm-beige/70">{rev.author}</span>
                                <span className="section-label opacity-60">{rev.company}</span>
                            </div>

                            {/* Bottom glow */}
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-transparent via-gold-accent to-transparent group-hover:w-full transition-all duration-1000" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

const PressBar = () => {
    const logos = ["VOGUE", "FORBES", "GQ", "WIRED", "MONOCLE"]
    return (
        <section className="bg-coffee-brown py-14 border-y border-gold-accent/8 overflow-hidden">
            <div className="container-custom px-6 flex flex-wrap justify-center md:justify-between items-center gap-10 md:gap-16">
                {logos.map((logo, i) => (
                    <motion.span
                        key={i}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08, duration: 0.8 }}
                        className="text-xl md:text-3xl font-serif font-black italic tracking-tighter text-warm-beige/15 hover:text-gold-accent/60 transition-colors duration-700 cursor-default select-none"
                    >
                        {logo}
                    </motion.span>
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
        <section className="bg-obsidian py-24 md:py-40 overflow-hidden border-t border-gold-accent/5">
            {/* Ambient */}
            <div className="glow-orb w-[500px] h-[500px] top-1/2 right-0 -translate-y-1/2 opacity-10" />

            <div className="container-custom px-6 md:px-24">
                <div className="max-w-3xl mx-auto flex flex-col gap-16">
                    {/* Header */}
                    <div className="flex flex-col gap-6 items-center text-center">
                        <div className="flex items-center gap-5">
                            <div className="gold-line" />
                            <span className="section-label">Common Questions</span>
                            <div className="gold-line" />
                        </div>
                        <h2 className="text-5xl md:text-7xl font-serif italic text-warm-beige leading-none">
                            Your Questions,<br />Answered.
                        </h2>
                    </div>

                    {/* Accordion */}
                    <div className="flex flex-col border-t border-gold-accent/10">
                        {faqs.map((f, i) => (
                            <div key={i} className="border-b border-gold-accent/10">
                                <button
                                    onClick={() => setOpen(open === i ? null : i)}
                                    className="w-full py-8 flex items-center justify-between gap-6 group text-left"
                                >
                                    <span className={`text-xl md:text-2xl font-serif italic transition-colors duration-500 ${open === i ? 'text-gold-light' : 'text-warm-beige/70 group-hover:text-warm-beige'}`}>
                                        {f.q}
                                    </span>
                                    <motion.div
                                        animate={{ rotate: open === i ? 45 : 0 }}
                                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                        className="shrink-0 w-8 h-8 rounded-full border border-gold-accent/30 flex items-center justify-center text-gold-accent group-hover:bg-gold-accent group-hover:border-transparent group-hover:text-rich-black transition-colors duration-500"
                                    >
                                        <Plus size={14} strokeWidth={2} />
                                    </motion.div>
                                </button>
                                <AnimatePresence>
                                    {open === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                            className="overflow-hidden"
                                        >
                                            <p className="pb-8 text-base md:text-lg text-warm-beige/45 leading-relaxed max-w-2xl font-light">
                                                {f.a}
                                            </p>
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
