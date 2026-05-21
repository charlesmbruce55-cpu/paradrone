'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'

const faqs = [
  {
    q: 'How does Paradrone compare to Everdrone and DroneMed?',
    a: 'Everdrone\'s Vastra Gotaland study showed only 2 patients shocked from 72 drone deployments. The NIHR-funded DroneMed study used a £7,999 DJI M300 that only flew at 20 mph and lost GPS on 2 out of 11 simulations. Our drone is purpose-built, costs £602 to manufacture, and travels at 60 mph — making it faster, cheaper, and more reliable than both. We also avoid the winch mechanism used by both competitors, which is a known slow point in payload handoff.',
  },
  {
    q: 'Why build your own drone instead of buying a DJI?',
    a: 'A custom build is what differentiates us. A DJI Matrice 300 costs £7,999 and is a general-purpose commercial drone — not optimised for medical payload delivery. Our drone is purpose-built for this single task, costs £602, travels at 60 mph vs. the 20 mph seen in trials, and uses a direct-to-ground delivery system rather than a slow winch. We retain full control over design, IP, and future improvements.',
  },
  {
    q: 'Is this legally deployable in the UK?',
    a: 'Not yet commercially — this is a university prototype. Full deployment would require CAA BVLOS (Beyond Visual Line of Sight) certification, which costs around £40,000 initially. Everdrone has already received this permission in Sweden from their National Aviation Authority, and the CAA is actively developing a pathway through Project Lifeline (supported by Gatwick Airport, Air Ambulance charities, and the CAA). We are planning our regulatory strategy in parallel with prototype development.',
  },
  {
    q: 'How do you plan to sell this to the NHS?',
    a: 'We offer a fully managed subscription service — not a one-time hardware sale. NHS ambulance trusts cannot easily make large one-off capital purchases, but recurring service contracts fit their budget cycles perfectly. We\'re targeting private ambulance services as our first clients (there are 382 listed with the CQC), before making the case to NHS trusts via NICE\'s QALY framework. At £20,000–£30,000 per QALY and 22.91 QALYs gained per life saved, our pricing leaves significant room to demonstrate value.',
  },
  {
    q: 'What medical equipment can the drone carry?',
    a: 'Our primary payload is the Schiller FRED EasyPort AED (780g, IP55, 6-year battery, £2,150). Our secondary payload is an EpiPen in a waterproof case (30g, £80 total). The 3D-printed payload bay is modular — future payloads include naloxone for opioid overdoses, glucagon kits for diabetic emergencies, and trauma first-aid packs.',
  },
  {
    q: 'What happens if the drone loses GPS signal?',
    a: 'Our drone uses both GPS and Attitude (ATTI) mode for resilience. If GPS is lost, ATTI mode allows continued operation. The drone also has an automatic return-to-home failsafe. The DroneMed study reported GPS loss in 2 of 11 simulations — our dual-mode system is designed specifically to handle this failure case.',
  },
  {
    q: 'Where are you targeting first and why?',
    a: 'Devon and Cornwall — specifically Exeter, Plymouth, Torquay, Falmouth, Newquay, St Ives and Bodmin. The South Western Ambulance Trust covers a large, partly rural geography with long response times, making it an ideal proving ground. We would deploy 2 drones per station across 7 cities under a managed service priced at approximately £165,000 per year to the trust.',
  },
  {
    q: 'How are you funding the project?',
    a: 'Pre-seed funding via university competitions: we are competing in the Big Ideas (£5,000) and Startup (£3,000) categories in November, and the Elevate EBIF Nationals (£6,000–£17,000 nationally). After prototype, we plan a seed round targeting angel investors and healthcare-focused VCs (Future Planet Capital, 415 Capital, Medtech Entrepreneurs) to fund CAA certification, insurance, and our first pilot contracts.',
  },
]

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <ScrollReveal delay={index * 0.04}>
      <div className={`border-b border-gray-200 last:border-0 ${open ? 'bg-gray-50' : ''} rounded-none transition-colors`}>
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left group"
        >
          <span className="font-display font-semibold text-gray-900 text-sm sm:text-base leading-snug group-hover:text-brand transition-colors">
            {faq.q}
          </span>
          <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0">
            <ChevronDown className="w-5 h-5 text-gray-400" />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ overflow: 'hidden' }}
            >
              <div className="px-6 pb-5 pt-0">
                <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ScrollReveal>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 section-grid opacity-30" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pill="FAQ"
          title="Common"
          titleAccent="Questions"
          subtitle="Everything you need to know about the Paradrone emergency response system."
        />

        <div className="mt-12 bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden divide-y divide-gray-200">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        <ScrollReveal delay={0.4} className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            Have a different question?{' '}
            <a href="#contact" className="text-brand hover:text-brand-dark transition-colors font-medium">
              Contact us
            </a>
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
