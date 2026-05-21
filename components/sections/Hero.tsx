'use client'

import { motion } from 'framer-motion'
import { ChevronDown, ArrowRight, PlayCircle } from 'lucide-react'

function ParadroneLogo({ size = 120 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size * 0.65}
      viewBox="0 0 120 78"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <line x1="10" y1="39" x2="40" y2="39" stroke="#2D5C42" strokeWidth="5.5" strokeLinecap="round"/>
      <line x1="80" y1="39" x2="110" y2="39" stroke="#2D5C42" strokeWidth="5.5" strokeLinecap="round"/>
      <line x1="40" y1="39" x2="46" y2="24" stroke="#2D5C42" strokeWidth="4" strokeLinecap="round"/>
      <line x1="80" y1="39" x2="74" y2="24" stroke="#2D5C42" strokeWidth="4" strokeLinecap="round"/>
      <line x1="40" y1="39" x2="46" y2="54" stroke="#2D5C42" strokeWidth="4" strokeLinecap="round"/>
      <line x1="80" y1="39" x2="74" y2="54" stroke="#2D5C42" strokeWidth="4" strokeLinecap="round"/>
      <ellipse cx="10" cy="39" rx="10" ry="4.5" fill="#2D5C42"/>
      <ellipse cx="10" cy="39" rx="3" ry="10" fill="#2D5C42" opacity="0.5"/>
      <circle cx="10" cy="39" r="3.5" fill="#1A3B29"/>
      <ellipse cx="110" cy="39" rx="10" ry="4.5" fill="#2D5C42"/>
      <ellipse cx="110" cy="39" rx="3" ry="10" fill="#2D5C42" opacity="0.5"/>
      <circle cx="110" cy="39" r="3.5" fill="#1A3B29"/>
      <circle cx="60" cy="39" r="22" fill="#2D5C42"/>
      <circle cx="60" cy="39" r="15" fill="#ffffff"/>
      <rect x="57" y="28" width="6" height="22" rx="2" fill="#2D5C42"/>
      <rect x="49" y="36" width="22" height="6" rx="2" fill="#2D5C42"/>
    </svg>
  )
}

export default function Hero() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-start overflow-hidden bg-white pt-24 pb-16">
      <div className="absolute inset-0 section-grid opacity-60" />
      <div className="orb w-[500px] h-[500px] top-[-150px] right-[-100px] bg-brand-pale/50" />
      <div className="orb w-[350px] h-[350px] bottom-[-80px] left-[-80px] bg-brand-pale/30" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">

        {/* ── Logo + Brand Name ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center mb-4"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="mb-5"
          >
            <ParadroneLogo size={90} />
          </motion.div>

          <h1
            className="font-brand font-black uppercase text-brand leading-none tracking-widest"
            style={{ fontSize: 'clamp(38px, 8vw, 88px)', letterSpacing: '0.08em' }}
          >
            PARADRONE
          </h1>
          <h2
            className="font-brand font-black uppercase text-brand-dark leading-none tracking-[0.35em]"
            style={{ fontSize: 'clamp(16px, 3.5vw, 40px)' }}
          >
            SYSTEMS
          </h2>
        </motion.div>

        {/* Pill badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="brand-pill mb-3"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse inline-block" />
          University of Exeter · Engineering Project 2025
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-gray-500 text-base sm:text-lg leading-relaxed max-w-2xl text-center mb-8"
        >
          Autonomous drones delivering AEDs and Epipens to cardiac emergencies in under 3 minutes — before the ambulance arrives.
        </motion.p>

        {/* ── Hero Video ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="w-full rounded-2xl overflow-hidden shadow-2xl bg-black mb-8"
          style={{ aspectRatio: '16/9' }}
        >
          <video
            className="w-full h-full object-cover"
            src="/videos/hero.mp4"
            autoPlay
            muted
            loop
            playsInline
            controls
          />
        </motion.div>

        {/* ── CTAs ── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-3 justify-center mb-10"
        >
          <button
            onClick={() => scrollToSection('how-it-works')}
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand hover:bg-brand-dark text-white font-semibold text-sm transition-colors shadow-brand-sm"
          >
            See How It Works
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-brand/30 hover:border-brand text-brand font-semibold text-sm transition-colors hover:bg-brand-pale"
          >
            <PlayCircle className="w-4 h-4" />
            Project Overview
          </button>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="flex flex-wrap items-center justify-center gap-8 pt-8 border-t border-gray-100 w-full max-w-xl"
        >
          {[
            { value: '< 3 min', label: 'Response Time' },
            { value: '60 mph', label: 'Top Speed' },
            { value: '£602', label: 'Build Cost' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-0.5">
              <span className="font-brand font-black text-2xl text-brand">{stat.value}</span>
              <span className="text-gray-400 text-xs uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-gray-400"
      >
        <span className="text-xs tracking-widest uppercase font-brand font-bold">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-scroll-bounce" />
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 divider" />
    </section>
  )
}
