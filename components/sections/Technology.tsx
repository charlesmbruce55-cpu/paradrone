import Image from 'next/image'
import { Zap, Navigation, Package, Camera, Battery, Shield, Wifi, Wind } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'

const specs = [
  { icon: Wind, value: '60', unit: 'mph', label: 'Max Flight Speed', color: 'text-brand', bg: 'bg-brand-pale', border: 'border-brand/20' },
  { icon: Package, value: '780', unit: 'g', label: 'AED Payload (Schiller)', color: 'text-red-500', bg: 'bg-red-50', border: 'border-red-100' },
  { icon: Zap, value: '£602', unit: '', label: 'Drone Build Cost', color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100' },
  { icon: Battery, value: 'GPS', unit: '+ATTI', label: 'Dual Navigation Modes', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
  { icon: Camera, value: '£21', unit: '', label: 'Onboard Camera Cost', color: 'text-pink-600', bg: 'bg-pink-50', border: 'border-pink-100' },
  { icon: Navigation, value: 'IP55', unit: '', label: 'Weather Protection', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
]

const features = [
  { icon: Shield, title: 'No Winch Required', desc: 'Unlike Everdrone and SkyBound, our drone lands directly — faster, simpler, no mechanical failure points.' },
  { icon: Wifi, title: 'GPS + ATTI Navigation', desc: 'Dual-mode navigation for resilience if GPS is lost. In the DroneMed study, GPS failed in 2 of 11 tests — we designed around this.' },
  { icon: Navigation, title: 'Autonomous Return-to-Base', desc: 'Fail-safe auto-return on low battery or comms loss, with full operator telemetry throughout the mission.' },
  { icon: Camera, title: 'Night-Capable Design', desc: 'Planned LED lighting and night-vision camera for 24/7 emergency deployment in all conditions.' },
]

function DronePhoto() {
  return (
    <div className="relative w-full aspect-[4/3] max-w-lg mx-auto rounded-2xl overflow-hidden">
      <Image
        src="/images/drone-real.jpg"
        alt="Paradrone MK1 — carbon fibre quadcopter with red/white AED payload box"
        fill
        className="object-contain"
        sizes="(max-width: 768px) 100vw, 600px"
        priority
      />
    </div>
  )
}

export default function Technology() {
  return (
    <section id="technology" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pill="Drone Technology"
          title="Built for Speed,"
          titleAccent="Precision & Low Cost"
          subtitle="Smaller, faster, and cheaper than competitor drones. Our custom build costs £602 — a fraction of the £7,999 DJI M300 used in rival studies — and travels at 60 mph vs. the 20 mph seen in the NIHR-funded DroneMed trial."
        />

        <div className="mt-16 grid lg:grid-cols-2 gap-14 items-center">
          <ScrollReveal direction="left">
            <div className="bg-gray-950 rounded-3xl overflow-hidden shadow-xl">
              <DronePhoto />
            </div>
          </ScrollReveal>

          <div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {specs.map((spec, i) => (
                <ScrollReveal key={spec.label} delay={i * 0.08} direction="right">
                  <div className={`${spec.bg} ${spec.border} border rounded-2xl p-4 card-hover`}>
                    <spec.icon className={`w-4 h-4 ${spec.color} mb-2.5`} />
                    <div className={`font-display font-bold text-xl ${spec.color}`}>
                      {spec.value}<span className="text-sm ml-0.5 text-gray-400">{spec.unit}</span>
                    </div>
                    <div className="text-gray-500 text-xs mt-1 leading-tight">{spec.label}</div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <div className="space-y-3">
              {features.map((feat, i) => (
                <ScrollReveal key={feat.title} delay={i * 0.08 + 0.4} direction="right">
                  <div className="flex gap-4 items-start bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                    <div className="w-8 h-8 rounded-lg bg-brand-pale border border-brand/20 flex items-center justify-center flex-shrink-0">
                      <feat.icon className="w-4 h-4 text-brand" />
                    </div>
                    <div>
                      <div className="text-gray-900 font-semibold text-sm">{feat.title}</div>
                      <div className="text-gray-500 text-xs leading-relaxed mt-0.5">{feat.desc}</div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
