import { Users, Clock, MapPin, Award } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'

const stats = [
  { icon: Clock, value: '< 3 min', label: 'Target Response Time', color: 'text-brand', bg: 'bg-brand-pale', border: 'border-brand/20' },
  { icon: MapPin, value: '60 mph', label: 'Drone Top Speed', color: 'text-red-500', bg: 'bg-red-50', border: 'border-red-100' },
  { icon: Users, value: '3', label: 'Core Team Members', color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100' },
  { icon: Award, value: '£602', label: 'Drone Build Cost', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
]

const timeline = [
  { date: 'Sep 2024', title: 'Project Inception', desc: 'Team formed at University of Exeter. Competitor research, market analysis and problem scoping completed.' },
  { date: 'Nov 2024', title: 'Big Ideas & Startup Pitch', desc: 'Competing in university Big Ideas (£5,000) and Startup (£3,000) categories to secure pre-seed funding.' },
  { date: 'Early 2025', title: 'Prototype Build', desc: 'Drone frame construction, Schiller AED payload integration, CAA regulatory strategy and IP filing.' },
  { date: 'Summer 2025', title: 'Trials & First Contracts', desc: 'Live field trials with South Western Ambulance Trust. Target first pilot contracts with private ambulance services.' },
]

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-60" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left */}
          <div>
            <SectionHeading
              pill="The Project"
              title="Engineering the"
              titleAccent="Future of Emergency Response"
              centered={false}
            />
            <div className="mt-8 space-y-5 text-gray-500 leading-relaxed">
              <ScrollReveal delay={0.2}>
                <p>
                  Paradrone is a University of Exeter engineering project tackling one of the most critical problems in emergency medicine: <strong className="text-gray-900">response time</strong>. Survival rates from cardiac arrest drop by roughly 10% for every minute without defibrillation — yet the average ambulance takes 8+ minutes to arrive.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <p>
                  We are building a <strong className="text-gray-900">smaller, faster, and cheaper</strong> autonomous drone than existing solutions like Everdrone and SkyBound — capable of travelling at 60 mph and delivering a Schiller FRED EasyPort AED directly to an out-of-hospital cardiac arrest, ahead of the ambulance, for a build cost of just £602 per unit.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.4}>
                <p>
                  Our initial target is the <strong className="text-gray-900">South Western Ambulance Trust</strong>, deploying across Devon and Cornwall — covering Exeter, Plymouth, Torquay, Falmouth and beyond — with a fully managed subscription service priced to meet NHS budget cycles.
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.5} className="mt-10">
              <div className="inline-flex items-center gap-4 bg-white border border-gray-200 rounded-2xl px-6 py-4 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-brand-pale border border-brand/20 flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-brand" />
                </div>
                <div>
                  <div className="text-gray-900 font-semibold font-display">University of Exeter</div>
                  <div className="text-gray-500 text-sm">Engineering Department · 2024–2025</div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <ScrollReveal key={stat.label} delay={i * 0.1}>
                  <div className={`${stat.bg} ${stat.border} border rounded-2xl p-5 card-hover`}>
                    <stat.icon className={`w-5 h-5 ${stat.color} mb-3`} />
                    <div className={`font-display font-bold text-2xl ${stat.color}`}>{stat.value}</div>
                    <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.3}>
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <h3 className="font-display font-semibold text-gray-900 mb-5 text-xs uppercase tracking-widest">Project Timeline</h3>
                <div className="space-y-0">
                  {timeline.map((item, i) => (
                    <div key={item.date} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-brand mt-1 flex-shrink-0" />
                        {i < timeline.length - 1 && (
                          <div className="w-px flex-1 bg-gradient-to-b from-blue-200 to-transparent mt-1" />
                        )}
                      </div>
                      <div className={`pb-5 ${i === timeline.length - 1 ? 'pb-0' : ''}`}>
                        <div className="text-xs text-brand font-mono mb-0.5">{item.date}</div>
                        <div className="text-gray-900 font-semibold text-sm">{item.title}</div>
                        <div className="text-gray-500 text-xs leading-relaxed mt-0.5">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
