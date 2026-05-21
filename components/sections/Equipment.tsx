'use client'

import { motion } from 'framer-motion'
import { HeartPulse, Syringe, Package, ArrowRight, AlertTriangle, Clock } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'

const equipment = [
  {
    icon: HeartPulse,
    title: 'Schiller FRED EasyPort AED',
    subtitle: 'Automated External Defibrillator',
    description: 'Our primary payload is the Schiller FRED EasyPort — a civilian-grade AED weighing just 780g. IP55 rated for dust and water resistance, with a 6-year battery life. The 999 operator guides the bystander through use while the ambulance is en route.',
    useCases: ['Cardiac Arrest', 'Ventricular Fibrillation', 'Out-of-Hospital OHCA'],
    weight: '780g',
    response: '< 3 min',
    borderColor: 'border-red-200',
    iconBg: 'bg-red-50',
    iconColor: 'text-red-500',
    headerBg: 'bg-red-500',
    badge: 'PRIMARY PAYLOAD · £2,150',
    badgeColor: 'text-red-500 bg-red-50 border-red-100',
  },
  {
    icon: Syringe,
    title: 'EpiPen Delivery',
    subtitle: 'Epinephrine Auto-Injector',
    description: 'Anaphylaxis can be fatal within minutes. Our drone delivers a standard EpiPen (170mm × 30mm, 30g) in a waterproof, shockproof case. At just £80 total, it\'s a low-cost, high-impact payload for allergic emergencies.',
    useCases: ['Anaphylactic Shock', 'Severe Allergy', 'Bee & Wasp Stings'],
    weight: '30g + case',
    response: '< 3 min',
    borderColor: 'border-brand/30',
    iconBg: 'bg-brand-pale',
    iconColor: 'text-brand',
    headerBg: 'bg-brand',
    badge: 'SECONDARY PAYLOAD · £80',
    badgeColor: 'text-brand bg-brand-pale border-brand/20',
  },
  {
    icon: Package,
    title: 'Future Payloads',
    subtitle: 'Modular Medical Platform',
    description: 'Our 3D-printed payload bay is modular by design. Planned additions include naloxone for opioid overdoses, glucagon kits for diabetic emergencies, and trauma first-aid packs — expanding impact well beyond cardiac events.',
    useCases: ['Naloxone (Overdose)', 'Glucagon Kit', 'Trauma First Aid'],
    weight: 'Up to 1.2 kg',
    response: '< 3 min',
    borderColor: 'border-purple-200',
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-600',
    headerBg: 'bg-purple-600',
    badge: 'FUTURE PAYLOAD',
    badgeColor: 'text-purple-600 bg-purple-50 border-purple-100',
  },
]

export default function Equipment() {
  return (
    <section id="equipment" className="py-24 lg:py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 section-grid opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pill="Medical Payloads"
          title="Life-Saving Equipment,"
          titleAccent="Delivered in Minutes"
          subtitle="Our certified medical payload compartment securely carries and releases equipment precisely at the emergency location — no winch, no delay."
        />

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {equipment.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.22 }}
                className={`bg-white border ${item.borderColor} rounded-3xl overflow-hidden shadow-sm card-hover h-full flex flex-col`}
              >
                {/* Coloured header strip */}
                <div className={`${item.headerBg} h-1.5 w-full`} />

                <div className="p-6 flex flex-col flex-1">
                  <span className={`inline-flex self-start text-xs font-semibold px-2.5 py-1 rounded-full border ${item.badgeColor} mb-4`}>
                    {item.badge}
                  </span>

                  <div className={`w-12 h-12 rounded-2xl ${item.iconBg} flex items-center justify-center mb-4`}>
                    <item.icon className={`w-6 h-6 ${item.iconColor}`} />
                  </div>

                  <h3 className="font-display font-bold text-lg text-gray-900 mb-1">{item.title}</h3>
                  <p className={`text-xs font-semibold ${item.iconColor} mb-4`}>{item.subtitle}</p>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1">{item.description}</p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {item.useCases.map((uc) => (
                      <span key={uc} className="text-xs px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 border border-gray-200">
                        {uc}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 pt-4 border-t border-gray-100 mb-5">
                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                      <Package className="w-3.5 h-3.5" />{item.weight}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                      <Clock className="w-3.5 h-3.5" />{item.response}
                    </div>
                  </div>

                  <button className={`group w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border ${item.borderColor} ${item.iconColor} text-sm font-semibold hover:bg-gray-50 transition-colors`}>
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.4} className="mt-10">
          <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-2xl px-6 py-4 max-w-2xl mx-auto">
            <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />
            <p className="text-gray-600 text-xs leading-relaxed">
              All payloads are secured in a custom 3D-printed, tamper-proof medical compartment — no winch required.
              Unlike Everdrone and SkyBound, our drone deploys directly to ground level for faster, simpler handoff. University of Exeter prototype — not yet commercially deployed.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
