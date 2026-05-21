'use client'

import { motion } from 'framer-motion'
import { Phone, Navigation, MapPin, Package, HeartPulse } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'

const steps = [
  {
    number: '01',
    icon: Phone,
    title: 'Emergency Detected',
    desc: 'A 999 call is received and classified. The dispatch system identifies the nearest available drone unit.',
    iconColor: 'text-red-500',
    iconBg: 'bg-red-50',
    border: 'border-red-100',
    numColor: 'text-red-400',
  },
  {
    number: '02',
    icon: Navigation,
    title: 'Drone Dispatched',
    desc: 'The nearest drone launches autonomously within seconds. Flight path calculated to avoid obstacles.',
    iconColor: 'text-brand',
    iconBg: 'bg-brand-pale',
    border: 'border-brand/20',
    numColor: 'text-brand-muted',
  },
  {
    number: '03',
    icon: MapPin,
    title: 'GPS Navigation',
    desc: 'The drone navigates at altitude via GPS + ATTI dual-mode, streaming live telemetry to operators.',
    iconColor: 'text-indigo-600',
    iconBg: 'bg-indigo-50',
    border: 'border-indigo-100',
    numColor: 'text-indigo-400',
  },
  {
    number: '04',
    icon: Package,
    title: 'Payload Delivered',
    desc: 'The drone descends and releases the Schiller AED or EpiPen directly to ground level — no winch.',
    iconColor: 'text-purple-600',
    iconBg: 'bg-purple-50',
    border: 'border-purple-100',
    numColor: 'text-purple-400',
  },
  {
    number: '05',
    icon: HeartPulse,
    title: 'Life Saved',
    desc: 'A bystander uses the equipment guided by the 999 operator — before the ambulance arrives.',
    iconColor: 'text-green-600',
    iconBg: 'bg-green-50',
    border: 'border-green-100',
    numColor: 'text-green-400',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 section-grid opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pill="The Process"
          title="From Emergency Call to"
          titleAccent="Delivery in Minutes"
          subtitle="Five seamless steps powered by autonomous systems, real-time GPS, and precision payload delivery."
        />

        {/* Desktop stepper */}
        <div className="hidden lg:block mt-20">
          <div className="relative">
            <div className="absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
            <div className="grid grid-cols-5 gap-6">
              {steps.map((step, i) => (
                <ScrollReveal key={step.number} delay={i * 0.1}>
                  <div className="flex flex-col items-center text-center group">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className={`relative w-24 h-24 rounded-2xl ${step.iconBg} border ${step.border} flex items-center justify-center mb-5 transition-all duration-300 group-hover:shadow-md bg-white`}
                    >
                      <step.icon className={`w-8 h-8 ${step.iconColor}`} />
                      <span className={`absolute -top-3 -right-3 w-6 h-6 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-xs font-bold ${step.numColor}`}>
                        {parseInt(step.number)}
                      </span>
                    </motion.div>
                    <h3 className="font-display font-semibold text-gray-900 text-sm mb-1.5">{step.title}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed">{step.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile stepper */}
        <div className="lg:hidden mt-12 space-y-0">
          {steps.map((step, i) => (
            <ScrollReveal key={step.number} delay={i * 0.08}>
              <div className="flex gap-5">
                <div className="flex flex-col items-center">
                  <div className={`w-11 h-11 rounded-xl ${step.iconBg} border ${step.border} flex items-center justify-center flex-shrink-0`}>
                    <step.icon className={`w-5 h-5 ${step.iconColor}`} />
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-px flex-1 bg-gradient-to-b from-gray-200 to-transparent mt-2" style={{ minHeight: '36px' }} />
                  )}
                </div>
                <div className="pb-7">
                  <div className={`text-xs font-mono ${step.numColor} mb-0.5`}>{step.number}</div>
                  <h3 className="font-display font-semibold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.5} className="mt-14 text-center">
          <div className="inline-flex items-center gap-3 bg-white border border-gray-200 rounded-2xl px-7 py-4 shadow-sm">
            <HeartPulse className="w-5 h-5 text-red-500 animate-pulse" />
            <p className="text-gray-600 text-sm">
              Estimated total process:{' '}
              <strong className="text-gray-900">under 3 minutes</strong> from call to delivery
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
