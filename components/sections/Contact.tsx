'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, User, MessageSquare, Send, Linkedin, Github, Twitter } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'

const subjects = [
  'General Enquiry',
  'Collaboration Opportunity',
  'Media & Press',
  'Technical Question',
  'Investment / Funding',
  'Other',
]

export default function Contact() {
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    await new Promise((r) => setTimeout(r, 1400))
    setSending(false)
    setSent(true)
  }

  const inputClass =
    'w-full bg-white rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 text-sm border border-gray-200 focus:border-brand/60 focus:outline-none focus:ring-2 focus:ring-brand/10 transition-all duration-200'

  return (
    <section id="contact" className="py-24 lg:py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pill="Get In Touch"
          title="Let&apos;s Talk About"
          titleAccent="Paradrone"
          subtitle="Questions, collaboration, media enquiries, or just want to learn more? We&apos;d love to hear from you."
        />

        <div className="mt-14 grid lg:grid-cols-5 gap-8">
          {/* Form */}
          <ScrollReveal direction="left" className="lg:col-span-3">
            <div className="bg-white border border-gray-200 rounded-3xl p-6 lg:p-8 shadow-sm">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center gap-4"
                >
                  <div className="w-14 h-14 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
                    <Send className="w-6 h-6 text-green-500" />
                  </div>
                  <h3 className="font-display font-bold text-gray-900 text-xl">Message Sent!</h3>
                  <p className="text-gray-500 text-sm max-w-xs">
                    Thanks for reaching out. We&apos;ll get back to you within 48 hours.
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                    className="mt-2 text-sm text-brand hover:text-brand-dark transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input type="text" required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={`${inputClass} pl-10`} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input type="email" required placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={`${inputClass} pl-10`} />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Subject</label>
                    <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className={inputClass}>
                      <option value="">Select a subject</option>
                      {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Message</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                      <textarea required rows={5} placeholder="Tell us about your enquiry..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inputClass} pl-10 resize-none`} />
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    disabled={sending}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gray-900 hover:bg-gray-700 text-white font-semibold transition-colors disabled:opacity-60"
                  >
                    {sending ? (
                      <>
                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                        Sending...
                      </>
                    ) : (
                      <><Send className="w-4 h-4" />Send Message</>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </ScrollReveal>

          {/* Info */}
          <ScrollReveal direction="right" delay={0.1} className="lg:col-span-2 space-y-5">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-5">
              <h3 className="font-display font-semibold text-gray-900 text-xs uppercase tracking-widest">Contact Info</h3>
              {[
                { icon: Mail, label: 'Project Email', value: 'paradrone@exeter.ac.uk', sub: undefined },
                { icon: User, label: 'Commercial Lead', value: 'Luc Rudman', sub: 'lr682@exeter.ac.uk' },
                { icon: MapPin, label: 'Location', value: 'University of Exeter', sub: 'Engineering Building, Exeter, EX4 4QF' },
              ].map(({ icon: Icon, label, value, sub }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-pale border border-brand/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-brand" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-0.5">{label}</div>
                    <div className="text-gray-900 text-sm font-medium">{value}</div>
                    {sub && <div className="text-gray-400 text-xs">{sub}</div>}
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="relative h-40" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)', backgroundImage: 'linear-gradient(rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.05) 1px, transparent 1px)', backgroundSize: '28px 28px' }}>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5">
                  <MapPin className="w-6 h-6 text-brand" />
                  <span className="text-gray-500 text-xs font-medium">University of Exeter</span>
                  <span className="text-gray-400 text-xs">Replace with Google Maps embed</span>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="w-3.5 h-3.5 rounded-full bg-brand border-2 border-white shadow-md" />
                  <div className="absolute inset-0 rounded-full bg-brand-pale/30 animate-ping" />
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">Follow the Project</div>
              <div className="flex gap-3">
                <a
                  href="https://www.instagram.com/p/DXbncIKCKSg/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-400 hover:text-pink-600 hover:border-pink-300 transition-all"
                  aria-label="Instagram"
                >
                  {/* Instagram icon — not in Lucide, using inline SVG */}
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
                  </svg>
                  <span className="text-xs">Instagram</span>
                </a>
                <a href="mailto:lr682@exeter.ac.uk" className="flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-400 hover:text-brand hover:border-brand/40 transition-all" aria-label="Email">
                  <Mail className="w-4 h-4" />
                  <span className="text-xs">Email</span>
                </a>
                <a href="#" className="flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-400 hover:text-blue-600 hover:border-blue-300 transition-all" aria-label="LinkedIn">
                  <Linkedin className="w-4 h-4" />
                  <span className="text-xs">LinkedIn</span>
                </a>
                <a href="#" className="flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-400 hover:text-gray-900 hover:border-gray-400 transition-all" aria-label="GitHub">
                  <Github className="w-4 h-4" />
                  <span className="text-xs">GitHub</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
