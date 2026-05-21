'use client'

import { motion } from 'framer-motion'
import { Linkedin, Github } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'

const team = [
  {
    initials: 'CB',
    name: 'Charles Bruce',
    role: 'Technical Lead',
    specialty: 'Drone Engineering, Autonomous Navigation & System Architecture',
    gradient: 'from-blue-600 to-blue-400',
    border: 'border-brand/20',
    bg: 'bg-brand-pale',
  },
  {
    initials: 'JW',
    name: 'Jamie Wickens',
    role: 'Project Manager',
    specialty: 'Project Delivery, CAA Regulatory Strategy & Operations',
    gradient: 'from-purple-600 to-purple-400',
    border: 'border-purple-100',
    bg: 'bg-purple-50',
  },
  {
    initials: 'LR',
    name: 'Luc Rudman',
    role: 'Commercial Lead',
    specialty: 'Revenue Modelling, NHS Partnerships & Market Strategy',
    gradient: 'from-emerald-600 to-emerald-400',
    border: 'border-emerald-100',
    bg: 'bg-emerald-50',
  },
]

export default function Team() {
  return (
    <section id="team" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 section-grid opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pill="The Team"
          title="The People Behind"
          titleAccent="Paradrone"
          subtitle="A focused team of University of Exeter students combining engineering expertise with commercial and regulatory strategy."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {team.map((member, i) => (
            <ScrollReveal key={member.name} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.22 }}
                className={`bg-white border ${member.border} rounded-3xl p-6 flex flex-col items-center text-center shadow-sm card-hover`}
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center mb-4 shadow-sm`}>
                  <span className="font-display font-bold text-xl text-white">{member.initials}</span>
                </div>

                <h3 className="font-display font-semibold text-gray-900 text-base mb-0.5">{member.name}</h3>
                <p className="text-brand text-xs font-semibold mb-2">{member.role}</p>
                <p className="text-gray-500 text-xs leading-relaxed mb-5">{member.specialty}</p>

                <div className="flex gap-2 mt-auto">
                  <a
                    href="#"
                    className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-900 hover:border-gray-400 transition-all"
                    aria-label={`${member.name} LinkedIn`}
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-900 hover:border-gray-400 transition-all"
                    aria-label={`${member.name} GitHub`}
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.4} className="mt-10 text-center">
          <p className="text-gray-400 text-sm">University of Exeter · Engineering Department · 2024–2025</p>
        </ScrollReveal>
      </div>
    </section>
  )
}
