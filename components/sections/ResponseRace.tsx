'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useAnimationFrame } from 'framer-motion'
import { CheckCircle, Truck, Clock } from 'lucide-react'
import ScrollReveal from '@/components/ui/ScrollReveal'

// SVG paths as strings
const DRONE_PATH_D = 'M 80 460 C 180 380, 450 220, 780 110'
const AMBULANCE_PATH_D = 'M 80 460 L 80 380 L 160 380 L 160 300 L 280 300 L 280 220 L 420 220 L 420 160 L 560 160 L 560 110 L 780 110'

// City road network
const ROADS = [
  'M 0 380 L 900 380',
  'M 0 300 L 900 300',
  'M 0 220 L 900 220',
  'M 0 160 L 900 160',
  'M 0 110 L 900 110',
  'M 160 0 L 160 600',
  'M 280 0 L 280 600',
  'M 420 0 L 420 600',
  'M 560 0 L 560 600',
  'M 700 0 L 700 600',
  // Diagonals / extra roads
  'M 0 460 L 900 460',
  'M 80 0 L 80 600',
]

// City blocks
const BLOCKS = [
  { x: 90, y: 120, w: 60, h: 70 },
  { x: 90, y: 210, w: 60, h: 80 },
  { x: 90, y: 310, w: 60, h: 60 },
  { x: 170, y: 120, w: 100, h: 70 },
  { x: 170, y: 230, w: 100, h: 60 },
  { x: 170, y: 310, w: 100, h: 60 },
  { x: 290, y: 120, w: 120, h: 90 },
  { x: 290, y: 230, w: 120, h: 60 },
  { x: 290, y: 310, w: 120, h: 60 },
  { x: 430, y: 170, w: 120, h: 40 },
  { x: 430, y: 230, w: 120, h: 60 },
  { x: 430, y: 310, w: 120, h: 60 },
  { x: 570, y: 120, w: 120, h: 30 },
  { x: 570, y: 170, w: 120, h: 40 },
  { x: 570, y: 230, w: 120, h: 60 },
  { x: 570, y: 310, w: 120, h: 60 },
  { x: 710, y: 120, w: 80, h: 230 },
  { x: 0, y: 120, w: 70, h: 250 },
]

function useSVGPathPosition(pathD: string, progress: number): { x: number; y: number; angle: number } {
  const pathRef = useRef<SVGPathElement | null>(null)

  useEffect(() => {
    if (typeof document === 'undefined') return
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    el.setAttribute('d', pathD)
    pathRef.current = el
  }, [pathD])

  if (!pathRef.current) return { x: 0, y: 0, angle: 0 }

  const totalLength = pathRef.current.getTotalLength()
  const clampedProgress = Math.max(0, Math.min(1, progress))
  const len = clampedProgress * totalLength
  const pt = pathRef.current.getPointAtLength(len)

  // Calculate angle from tangent
  const delta = 2
  const pt2 = pathRef.current.getPointAtLength(Math.min(len + delta, totalLength))
  const angle = Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * (180 / Math.PI)

  return { x: pt.x, y: pt.y, angle }
}

function DroneVehicleIcon({ x, y, angle }: { x: number; y: number; angle: number }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${angle})`} style={{ filter: 'drop-shadow(0 0 8px rgba(59,130,246,0.9))' }}>
      {/* Drone body */}
      <rect x="-10" y="-6" width="20" height="12" rx="3" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5"/>
      {/* Rotors */}
      <ellipse cx="-12" cy="-8" rx="6" ry="2" fill="none" stroke="#60a5fa" strokeWidth="1" opacity="0.8"/>
      <ellipse cx="12" cy="-8" rx="6" ry="2" fill="none" stroke="#60a5fa" strokeWidth="1" opacity="0.8"/>
      <ellipse cx="-12" cy="8" rx="6" ry="2" fill="none" stroke="#60a5fa" strokeWidth="1" opacity="0.8"/>
      <ellipse cx="12" cy="8" rx="6" ry="2" fill="none" stroke="#60a5fa" strokeWidth="1" opacity="0.8"/>
      {/* Center LED */}
      <circle cx="0" cy="0" r="3" fill="#3b82f6"/>
    </g>
  )
}

function AmbulanceVehicleIcon({ x, y, angle }: { x: number; y: number; angle: number }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${angle})`} style={{ filter: 'drop-shadow(0 0 6px rgba(239,68,68,0.8))' }}>
      {/* Ambulance body */}
      <rect x="-12" y="-7" width="24" height="14" rx="2" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1.5"/>
      {/* Cross */}
      <rect x="-2" y="-5" width="4" height="10" rx="1" fill="#ef4444"/>
      <rect x="-5" y="-2" width="10" height="4" rx="1" fill="#ef4444"/>
      {/* Wheels */}
      <circle cx="-7" cy="7" r="3" fill="#1f2937" stroke="#6b7280" strokeWidth="1"/>
      <circle cx="7" cy="7" r="3" fill="#1f2937" stroke="#6b7280" strokeWidth="1"/>
    </g>
  )
}

function RaceMapInner({ progress }: { progress: number }) {
  const droneProgress = Math.min(progress / 0.65, 1)
  const ambulanceProgress = Math.min(progress / 1.0, 0.88)

  const dronePos = useSVGPathPosition(DRONE_PATH_D, droneProgress)
  const ambulancePos = useSVGPathPosition(AMBULANCE_PATH_D, ambulanceProgress)

  const dronePathLength = Math.min(droneProgress, 1)
  const ambPathLength = Math.min(ambulanceProgress, 1)
  const droneArrived = droneProgress >= 1
  const showFinalText = progress >= 0.75

  // ETA countdown
  const droneETA = droneArrived ? '00:00' : formatETA(Math.max(0, 177 - Math.floor(droneProgress * 177)))
  const ambETA = formatETA(Math.max(0, 510 - Math.floor(ambulanceProgress * 450)))

  return (
    <div className="relative w-full" style={{ aspectRatio: '900/600' }}>
      <svg
        viewBox="0 0 900 600"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
        className="rounded-2xl overflow-hidden"
      >
        <defs>
          <filter id="blur-glow">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feComposite in="SourceGraphic" in2="blur" operator="over"/>
          </filter>
          <filter id="drone-glow">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feComposite in="SourceGraphic" in2="blur" operator="over"/>
          </filter>
        </defs>

        {/* Map background */}
        <rect width="900" height="600" fill="#f0f4f8"/>

        {/* City blocks */}
        {BLOCKS.map((b, i) => (
          <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx="3" fill="#dde3ec" opacity="0.8"/>
        ))}

        {/* Road network */}
        {ROADS.map((d, i) => (
          <path key={i} d={d} stroke="#c8d0de" strokeWidth="8" fill="none" strokeLinecap="round"/>
        ))}
        {ROADS.map((d, i) => (
          <path key={`center-${i}`} d={d} stroke="#d8e0ef" strokeWidth="1" fill="none" strokeDasharray="8 8" strokeLinecap="round"/>
        ))}

        {/* Emergency location marker */}
        <circle cx="780" cy="110" r="22" fill="#fef2f2" stroke="#fca5a5" strokeWidth="2"/>
        <circle cx="780" cy="110" r="12" fill="#fee2e2" stroke="#ef4444" strokeWidth="2"/>
        <circle cx="780" cy="110" r="5" fill="#ef4444"/>
        {/* Pulse rings on emergency */}
        <circle cx="780" cy="110" r="28" fill="none" stroke="#ef4444" strokeWidth="1.5" opacity="0.4">
          <animate attributeName="r" values="22;40;22" dur="2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.4;0;0.4" dur="2s" repeatCount="indefinite"/>
        </circle>

        {/* Origin marker */}
        <circle cx="80" cy="460" r="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="2"/>
        <circle cx="80" cy="460" r="4" fill="#3b82f6"/>

        {/* Ambulance path trace (road-constrained) */}
        <path
          d={AMBULANCE_PATH_D}
          fill="none"
          stroke="#fca5a5"
          strokeWidth="3"
          strokeDasharray="1000"
          strokeDashoffset={`${1000 - ambPathLength * 1000}`}
          strokeLinecap="round"
          opacity="0.5"
        />

        {/* Drone path glow trace */}
        <path
          d={DRONE_PATH_D}
          fill="none"
          stroke="#93c5fd"
          strokeWidth="5"
          strokeDasharray="1000"
          strokeDashoffset={`${1000 - dronePathLength * 1000}`}
          strokeLinecap="round"
          opacity="0.3"
          filter="url(#blur-glow)"
        />
        {/* Drone path main */}
        <path
          d={DRONE_PATH_D}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="2.5"
          strokeDasharray="8 4"
          strokeDashoffset={`${1000 - dronePathLength * 1000}`}
          strokeLinecap="round"
        />

        {/* Vehicles */}
        <AmbulanceVehicleIcon x={ambulancePos.x} y={ambulancePos.y} angle={ambulancePos.angle} />
        <DroneVehicleIcon x={dronePos.x} y={dronePos.y} angle={dronePos.angle} />

        {/* Arrival indicator */}
        {droneArrived && (
          <g>
            <circle cx="780" cy="110" r="30" fill="#22c55e" opacity="0.2">
              <animate attributeName="r" values="20;40;20" dur="1.5s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0.3;0;0.3" dur="1.5s" repeatCount="indefinite"/>
            </circle>
            <text x="780" y="80" textAnchor="middle" fill="#22c55e" fontSize="11" fontWeight="bold" fontFamily="monospace">DELIVERED</text>
          </g>
        )}

        {/* Labels */}
        <text x="80" y="488" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="monospace">DISPATCH</text>
        <text x="780" y="148" textAnchor="middle" fill="#dc2626" fontSize="9" fontFamily="monospace">EMERGENCY</text>
      </svg>

      {/* ETA overlay */}
      <div className="absolute top-4 left-4 right-4 flex justify-between pointer-events-none">
        <div className={`bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 shadow-sm border transition-all duration-500 ${droneArrived ? 'border-green-300' : 'border-blue-200'}`}>
          <div className="text-xs text-gray-400 mb-0.5 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-600 inline-block" />
            DRONE
          </div>
          <div className={`font-mono font-bold text-lg leading-none ${droneArrived ? 'text-green-600' : 'text-blue-700'}`}>
            {droneETA}
          </div>
          {droneArrived && <div className="text-green-600 text-xs mt-0.5">✓ Arrived</div>}
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 shadow-sm border border-red-200">
          <div className="text-xs text-gray-400 mb-0.5 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
            AMBULANCE
          </div>
          <div className="font-mono font-bold text-lg leading-none text-red-500">{ambETA}</div>
        </div>
      </div>

      {showFinalText && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 w-max"
        >
          <div className="bg-white/90 backdrop-blur-sm border border-green-200 rounded-xl px-5 py-2.5 shadow-sm text-center">
            <p className="text-green-700 text-sm font-semibold">Direct aerial response saves critical minutes.</p>
          </div>
        </motion.div>
      )}
    </div>
  )
}

function formatETA(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function ResponseRace() {
  const outerRef = useRef<HTMLDivElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start end', 'end start'],
  })

  useAnimationFrame(() => {
    const raw = scrollYProgress.get()
    const mapped = Math.max(0, Math.min(1, (raw - 0.05) / 0.8))
    setProgress(mapped)
  })

  return (
    <section id="response-race" className="relative bg-slate-50" ref={outerRef}>
      <div className="absolute inset-0 section-grid opacity-40" />
      <div style={{ height: '300vh' }}>
        <div ref={stickyRef} className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            {/* Heading */}
            <div className="text-center mb-8">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-red-50 text-red-500 border border-red-100 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse inline-block" />
                Time-Critical Response
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-gray-900 leading-tight mt-2">
                Time-Critical Emergencies Are{' '}
                <span className="gradient-text">Where We Thrive</span>
              </h2>
              <p className="text-gray-500 text-lg mt-3 max-w-2xl mx-auto">
                Our autonomous drones bypass traffic and deliver life-saving equipment faster than traditional emergency vehicles.
              </p>
            </div>

            {/* Race map */}
            <div className="w-full max-w-4xl mx-auto">
              <RaceMapInner progress={progress} />
            </div>

            {/* Bottom stats */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <div className="flex items-center gap-3 bg-white border border-blue-200 rounded-xl px-5 py-3 shadow-sm">
                <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <div className="text-gray-900 font-bold font-display text-lg">2:57</div>
                  <div className="text-gray-400 text-xs">Drone ETA</div>
                </div>
              </div>

              <div className="text-gray-400 text-sm font-semibold">vs</div>

              <div className="flex items-center gap-3 bg-white border border-red-200 rounded-xl px-5 py-3 shadow-sm">
                <div className="w-8 h-8 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center">
                  <Truck className="w-4 h-4 text-red-500" />
                </div>
                <div>
                  <div className="text-gray-900 font-bold font-display text-lg">8:30</div>
                  <div className="text-gray-400 text-xs">Ambulance ETA</div>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-white border border-green-200 rounded-xl px-5 py-3 shadow-sm">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <div>
                  <div className="text-green-600 font-bold font-display text-lg">3× Faster</div>
                  <div className="text-gray-400 text-xs">Drone advantage</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
