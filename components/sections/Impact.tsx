import { TrendingUp, MapPin, Users, Clock } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import AnimatedCounter from '@/components/ui/AnimatedCounter'

const stats = [
  {
    icon: Clock,
    value: 10,
    suffix: '%',
    decimals: 0,
    label: 'Survival Drop Per Minute',
    desc: 'Cardiac arrest survival falls 10% for every minute without defibrillation.',
    color: 'text-red-500',
    border: 'border-red-200',
    bg: 'bg-red-50',
    iconBg: 'bg-red-100',
  },
  {
    icon: TrendingUp,
    value: 22.91,
    suffix: ' QALY',
    decimals: 2,
    label: 'Avg. Gain Per Life Saved',
    desc: 'Each OHCA survivor who receives early defibrillation gains 22.91 Quality Adjusted Life Years.',
    color: 'text-green-600',
    border: 'border-green-200',
    bg: 'bg-green-50',
    iconBg: 'bg-green-100',
  },
  {
    icon: Users,
    value: 80,
    suffix: '%',
    decimals: 0,
    label: 'Cardiac Arrests at Home',
    desc: 'Around 80% of out-of-hospital cardiac arrests happen at the patient\'s home — not in public.',
    color: 'text-brand',
    border: 'border-brand/30',
    bg: 'bg-brand-pale',
    iconBg: 'bg-brand-pale',
  },
  {
    icon: MapPin,
    value: 4239,
    suffix: 'M',
    decimals: 0,
    label: 'NHS Ambulance Spend',
    desc: 'NHS expenditure on ambulance services in 2024/25 was £4.239 billion — a market we can reduce pressure on.',
    color: 'text-purple-600',
    border: 'border-purple-200',
    bg: 'bg-purple-50',
    iconBg: 'bg-purple-100',
  },
]

const barData = [
  { label: 'Exeter (Urban)', drone: 2.5, ambulance: 7.0, maxVal: 10 },
  { label: 'Torquay / Plymouth', drone: 2.8, ambulance: 9.0, maxVal: 12 },
  { label: 'Rural Devon', drone: 3.2, ambulance: 16.0, maxVal: 20 },
  { label: 'Remote Cornwall', drone: 4.0, ambulance: 28.0, maxVal: 30 },
]

export default function Impact() {
  return (
    <section id="impact" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pill="Real-World Impact"
          title="The Numbers That"
          titleAccent="Change Lives"
          subtitle="Emergency response time is the single biggest factor in survival outcomes. Paradrone directly addresses this gap across Devon and Cornwall."
        />

        {/* Stat cards */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className={`bg-white border ${stat.border} rounded-2xl p-5 card-hover shadow-sm`}>
                <div className={`w-9 h-9 rounded-xl ${stat.iconBg} flex items-center justify-center mb-4`}>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div className={`font-display font-bold text-3xl ${stat.color} mb-1`}>
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} duration={2200} decimals={stat.decimals ?? 0} />
                </div>
                <div className="text-gray-900 font-semibold text-sm mb-1.5">{stat.label}</div>
                <div className="text-gray-500 text-xs leading-relaxed">{stat.desc}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Charts */}
        <div className="mt-14 grid lg:grid-cols-2 gap-8">
          <ScrollReveal direction="left">
            <div className="bg-white border border-gray-200 rounded-3xl p-6 lg:p-8 shadow-sm">
              <h3 className="font-display font-semibold text-gray-900 mb-1">Response Time Comparison</h3>
              <p className="text-gray-500 text-sm mb-7">Drone vs. ambulance ETA across our target area (minutes)</p>
              <div className="space-y-6">
                {barData.map((row) => (
                  <div key={row.label}>
                    <div className="text-xs font-medium text-gray-600 mb-2">{row.label}</div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-brand text-xs w-16 text-right shrink-0 font-medium">Drone</span>
                      <div className="flex-1 h-6 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-brand to-brand-light rounded-full flex items-center pl-2.5 text-xs font-semibold text-white"
                          style={{ width: `${(row.drone / row.maxVal) * 100}%` }}
                        >
                          {row.drone}m
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-red-500 text-xs w-16 text-right shrink-0 font-medium">Ambulance</span>
                      <div className="flex-1 h-6 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-red-400 to-red-300 rounded-full flex items-center pl-2.5 text-xs font-semibold text-white"
                          style={{ width: `${(row.ambulance / row.maxVal) * 100}%` }}
                        >
                          {row.ambulance}m
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.1}>
            <div className="space-y-4">
              {[
                {
                  icon: MapPin,
                  color: 'text-brand',
                  bg: 'bg-brand-pale',
                  border: 'border-brand/20',
                  title: 'Devon & Cornwall: Our First Market',
                  body: 'Targeting the South Western Ambulance Trust across 7 cities — Exeter, Plymouth, Torquay, Falmouth, Newquay, St Ives and Bodmin. Two drones per station, managed as a fully-subscribed service for approximately £165,000 per year.',
                },
                {
                  icon: TrendingUp,
                  color: 'text-purple-600',
                  bg: 'bg-purple-50',
                  border: 'border-purple-100',
                  title: 'NICE QALY Value Case',
                  body: 'NICE pays £20,000–£30,000 per QALY. If Paradrone saves 3–4 lives per year in Devon/Cornwall — each gaining 22.91 QALYs — that is £1.37M–£2.75M in clinical value. Priced below this threshold, we make a compelling case for NHS adoption.',
                },
                {
                  icon: Users,
                  color: 'text-green-600',
                  bg: 'bg-green-50',
                  border: 'border-green-100',
                  title: 'Bystander-Led Resuscitation',
                  body: 'Research confirms that guiding bystanders through AED use is as important as delivery speed. Our system keeps the 999 operator on the line and talks them through every step — the drone is the delivery mechanism.',
                },
              ].map((card) => (
                <div key={card.title} className={`bg-white border ${card.border} rounded-2xl p-5 shadow-sm`}>
                  <div className="flex items-start gap-3">
                    <div className={`w-9 h-9 rounded-xl ${card.bg} flex items-center justify-center flex-shrink-0`}>
                      <card.icon className={`w-4 h-4 ${card.color}`} />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-gray-900 text-sm mb-1.5">{card.title}</h4>
                      <p className="text-gray-500 text-xs leading-relaxed">{card.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
