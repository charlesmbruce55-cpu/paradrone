'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Technology', href: '#technology' },
  { label: 'Equipment', href: '#equipment' },
  { label: 'Impact', href: '#impact' },
  { label: 'Team', href: '#team' },
]

/* Recreated Paradrone Systems logo mark as inline SVG */
function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size * 0.62}
      viewBox="0 0 120 74"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Left arm */}
      <line x1="12" y1="37" x2="42" y2="37" stroke="#2D5C42" strokeWidth="5" strokeLinecap="round"/>
      {/* Right arm */}
      <line x1="78" y1="37" x2="108" y2="37" stroke="#2D5C42" strokeWidth="5" strokeLinecap="round"/>
      {/* Upper-left arm (landing) */}
      <line x1="42" y1="37" x2="48" y2="25" stroke="#2D5C42" strokeWidth="4" strokeLinecap="round"/>
      {/* Upper-right arm */}
      <line x1="78" y1="37" x2="72" y2="25" stroke="#2D5C42" strokeWidth="4" strokeLinecap="round"/>
      {/* Lower-left arm */}
      <line x1="42" y1="37" x2="48" y2="52" stroke="#2D5C42" strokeWidth="4" strokeLinecap="round"/>
      {/* Lower-right arm */}
      <line x1="78" y1="37" x2="72" y2="52" stroke="#2D5C42" strokeWidth="4" strokeLinecap="round"/>

      {/* Left propeller blade 1 */}
      <ellipse cx="12" cy="37" rx="11" ry="5" fill="#2D5C42"/>
      {/* Left motor cap */}
      <circle cx="12" cy="37" r="4" fill="#1A3B29"/>
      {/* Left prop detail (second blade offset) */}
      <ellipse cx="12" cy="37" rx="3" ry="11" fill="#2D5C42" opacity="0.55"/>

      {/* Right propeller blade 1 */}
      <ellipse cx="108" cy="37" rx="11" ry="5" fill="#2D5C42"/>
      {/* Right motor cap */}
      <circle cx="108" cy="37" r="4" fill="#1A3B29"/>
      {/* Right prop detail */}
      <ellipse cx="108" cy="37" rx="3" ry="11" fill="#2D5C42" opacity="0.55"/>

      {/* Center outer ring */}
      <circle cx="60" cy="37" r="20" fill="#2D5C42"/>
      {/* Center inner ring */}
      <circle cx="60" cy="37" r="14" fill="#ffffff"/>
      {/* Medical cross — vertical */}
      <rect x="57" y="27" width="6" height="20" rx="1.5" fill="#2D5C42"/>
      {/* Medical cross — horizontal */}
      <rect x="50" y="34" width="20" height="6" rx="1.5" fill="#2D5C42"/>
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/96 backdrop-blur-xl border-b border-gray-200 shadow-sm'
          : 'bg-white/85 backdrop-blur-sm',
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">

            {/* Logo */}
            <a
              href="#"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-3 group"
            >
              <LogoMark size={38} />
              <div className="flex flex-col leading-none">
                <span
                  className="font-brand font-black uppercase tracking-widest text-brand leading-none"
                  style={{ fontSize: '13px', letterSpacing: '0.12em' }}
                >
                  Paradrone
                </span>
                <span
                  className="font-brand font-black uppercase tracking-widest text-brand-dark leading-none"
                  style={{ fontSize: '9px', letterSpacing: '0.22em' }}
                >
                  Systems
                </span>
              </div>
            </a>

            {/* Desktop links */}
            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-sm text-gray-500 hover:text-brand transition-colors font-medium"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleNavClick('#contact')}
                className="hidden lg:inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-brand hover:bg-brand-dark text-white text-sm font-semibold transition-colors"
              >
                Get In Touch
              </button>
              <button
                className="lg:hidden p-2 text-gray-500 hover:text-brand transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white pt-16"
          >
            <div className="flex flex-col items-center justify-center gap-7 h-full pb-20">
              {/* Logo centred in menu */}
              <div className="flex flex-col items-center gap-2 mb-4">
                <LogoMark size={56} />
                <div className="text-center">
                  <div className="font-brand font-black uppercase tracking-widest text-brand text-xl">Paradrone</div>
                  <div className="font-brand font-black uppercase tracking-[0.3em] text-brand-dark text-xs">Systems</div>
                </div>
              </div>

              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNavClick(link.href)}
                  className="text-xl font-display font-semibold text-gray-800 hover:text-brand transition-colors"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                onClick={() => handleNavClick('#contact')}
                className="mt-2 px-8 py-3 rounded-full bg-brand text-white font-semibold text-lg"
              >
                Get In Touch
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
