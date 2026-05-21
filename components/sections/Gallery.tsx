'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, PlayCircle } from 'lucide-react'
import Image from 'next/image'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'

type MediaItem = {
  type: 'image' | 'video'
  src: string
  label: string
  caption: string
  date: string
}

const mediaItems: MediaItem[] = [
  {
    type: 'image',
    src: '/images/01-team-concept.jpg',
    label: 'The Beginning',
    caption: 'The Paradrone Systems team out in the field with an early fixed-wing proof-of-concept — testing aerodynamic principles before committing to the multirotor design.',
    date: 'January 2025',
  },
  {
    type: 'image',
    src: '/images/02-glider-launch.jpg',
    label: 'Early Flight Tests',
    caption: 'Hand-launching the fixed-wing prototype to validate payload delivery concepts and study flight paths before transitioning to the quadcopter build.',
    date: 'January 2025',
  },
  {
    type: 'video',
    src: '/videos/01-glider-flight.mp4',
    label: 'Glider Flight Video',
    caption: 'Video footage from our early fixed-wing tests — the first step in understanding aerial delivery dynamics for the Paradrone platform.',
    date: 'January 2025',
  },
  {
    type: 'image',
    src: '/images/03-frame-assembly.jpg',
    label: 'Frame Assembly',
    caption: 'Assembling the carbon fibre quadcopter frame in the University of Exeter engineering lab. The lightweight frame is central to hitting our 60 mph target speed.',
    date: 'March 2025',
  },
  {
    type: 'image',
    src: '/images/04-team-planning.jpg',
    label: 'Campus Planning Session',
    caption: 'The team working through flight controller configuration outside the Exeter campus — balancing software setup with hardware integration.',
    date: 'March 2025',
  },
  {
    type: 'image',
    src: '/images/05-soldering.jpg',
    label: 'Electronics Work',
    caption: 'Precision soldering of the flight controller and ESC stack — getting the avionics wired correctly is critical for stable autonomous flight.',
    date: 'March 2025',
  },
  {
    type: 'image',
    src: '/images/06-battery-test.jpg',
    label: 'Battery Integration',
    caption: 'First power-on with LiPo battery connected — checking motor spin-up and flight controller initialisation on the bench before any outdoor flight.',
    date: 'March 2025',
  },
  {
    type: 'image',
    src: '/images/07-assembly-smiling.jpg',
    label: 'Build Progress',
    caption: 'Motors and propellers fitted, battery wired in — the drone taking shape. Every successful power cycle builds confidence in the build.',
    date: 'March 2025',
  },
  {
    type: 'image',
    src: '/images/08-multimeter.jpg',
    label: 'Electrical Testing',
    caption: 'Methodical multimeter checks across all solder joints and motor outputs — ensuring zero shorts and correct voltage delivery before arming.',
    date: 'March 2025',
  },
  {
    type: 'image',
    src: '/images/09-drone-wiring.jpg',
    label: 'Full Drone Assembly',
    caption: 'The completed frame with all four motors, ESCs, flight controller and wiring harness installed — ready for Betaflight configuration.',
    date: 'April 2025',
  },
  {
    type: 'image',
    src: '/images/10-betaflight-setup.jpg',
    label: 'Betaflight Configuration',
    caption: 'Configuring flight modes, PID tuning and GPS failsafes in Betaflight with the TX16S controller — the final software step before outdoor tests.',
    date: 'April 2025',
  },
  {
    type: 'video',
    src: '/videos/02-drone-test-1.mp4',
    label: 'First Drone Tests',
    caption: 'Video from our initial outdoor drone flight tests — evaluating stability, motor response and control authority before payload integration.',
    date: 'April 2025',
  },
  {
    type: 'video',
    src: '/videos/03-drone-test-2.mp4',
    label: 'Flight Footage',
    caption: 'Further flight test footage — pushing the envelope on speed and manoeuvrability as we refine the autonomous navigation parameters.',
    date: 'April 2025',
  },
  {
    type: 'image',
    src: '/images/11-field-testing.jpg',
    label: 'Field Testing',
    caption: 'Out in the field for structured test flights — validating GPS accuracy, battery endurance and delivery mechanism performance.',
    date: 'May 2025',
  },
]

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 50 : -50, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -50 : 50, opacity: 0 }),
}

function VideoSlide({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => { ref.current?.load() }, [src])
  return (
    <video ref={ref} className="w-full h-full object-contain" controls playsInline preload="metadata">
      <source src={src} type="video/mp4" />
    </video>
  )
}

export default function Gallery() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const stripRef = useRef<HTMLDivElement>(null)

  const go = useCallback((idx: number) => {
    setDirection(idx > current ? 1 : -1)
    setCurrent(idx)
  }, [current])

  const prev = useCallback(() => go(current === 0 ? mediaItems.length - 1 : current - 1), [current, go])
  const next = useCallback(() => go(current === mediaItems.length - 1 ? 0 : current + 1), [current, go])

  // Keyboard arrows
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [prev, next])

  // Auto-scroll thumbnail strip to active
  useEffect(() => {
    const strip = stripRef.current
    if (!strip) return
    const thumb = strip.children[current] as HTMLElement
    if (!thumb) return
    const left = thumb.offsetLeft
    const right = left + thumb.offsetWidth
    const viewLeft = strip.scrollLeft
    const viewRight = viewLeft + strip.offsetWidth
    if (left < viewLeft) strip.scrollTo({ left: left - 12, behavior: 'smooth' })
    else if (right > viewRight) strip.scrollTo({ left: right - strip.offsetWidth + 12, behavior: 'smooth' })
  }, [current])

  const item = mediaItems[current]

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-40" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pill="Gallery & Media"
          title="From Lab to"
          titleAccent="Field"
          subtitle="Our development journey — from early concept testing to field-ready drone. 11 photos and 3 videos across 5 months of build."
        />

        <ScrollReveal className="mt-14">
          {/* ── Main display ── */}
          <div
            className="relative bg-gray-950 rounded-3xl overflow-hidden shadow-xl group"
            style={{ aspectRatio: '16/9' }}
          >
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="absolute inset-0"
              >
                {item.type === 'image' ? (
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 1200px"
                    priority={current === 0}
                  />
                ) : (
                  <VideoSlide src={item.src} />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Caption gradient overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-6 py-5 pointer-events-none">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-white font-brand font-black text-sm uppercase tracking-widest mb-1">
                    {item.label}
                  </p>
                  <p className="text-white/75 text-xs leading-relaxed max-w-xl hidden sm:block">
                    {item.caption}
                  </p>
                </div>
                <span className="text-white/50 text-xs font-mono shrink-0 bg-black/30 px-2 py-0.5 rounded-full">
                  {item.date}
                </span>
              </div>
            </div>

            {/* Slide counter */}
            <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white/80 text-xs font-mono px-3 py-1.5 rounded-full">
              {current + 1} / {mediaItems.length}
            </div>

            {/* Video badge */}
            {item.type === 'video' && (
              <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-brand text-white text-xs font-bold px-3 py-1.5 rounded-full">
                <PlayCircle className="w-3.5 h-3.5" />
                VIDEO
              </div>
            )}

            {/* Prev arrow */}
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center text-gray-800 transition-all duration-200 opacity-0 group-hover:opacity-100 focus:opacity-100 sm:opacity-100"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Next arrow */}
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center text-gray-800 transition-all duration-200 opacity-0 group-hover:opacity-100 focus:opacity-100 sm:opacity-100"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile caption */}
          <p className="sm:hidden text-gray-500 text-sm leading-relaxed mt-3">{item.caption}</p>

          {/* ── Thumbnail strip ── */}
          <div
            ref={stripRef}
            className="flex gap-2 mt-4 overflow-x-auto no-scrollbar py-1"
          >
            {mediaItems.map((m, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                title={m.label}
                className={`relative flex-shrink-0 rounded-xl overflow-hidden transition-all duration-200 ${
                  i === current
                    ? 'ring-2 ring-brand ring-offset-2 ring-offset-slate-50 scale-105 opacity-100'
                    : 'opacity-55 hover:opacity-85 hover:scale-105'
                }`}
                style={{ width: 88, height: 60 }}
              >
                {m.type === 'image' ? (
                  <Image src={m.src} alt={m.label} fill className="object-cover" sizes="88px" />
                ) : (
                  <div className="w-full h-full bg-gray-800 flex flex-col items-center justify-center gap-0.5">
                    <PlayCircle className="w-5 h-5 text-white/70" />
                    <span className="text-white/50 text-[9px] font-bold uppercase tracking-wide">Video</span>
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-1.5 mt-4">
            {mediaItems.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className={`rounded-full transition-all duration-200 ${
                  i === current ? 'w-5 h-1.5 bg-brand' : 'w-1.5 h-1.5 bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
