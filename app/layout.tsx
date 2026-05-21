import type { Metadata } from 'next'
import { Inter, Space_Grotesk, Montserrat } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ProgressBar from '@/components/ui/ProgressBar'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['700', '800', '900'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Paradrone Systems — Autonomous Emergency Response Drones',
  description: 'University of Exeter engineering project: autonomous drone-based emergency medical response delivering AEDs and life-saving equipment faster than traditional ambulances.',
  keywords: ['Paradrone Systems', 'emergency drone', 'AED delivery', 'autonomous drone', 'medical response', 'first responder', 'University of Exeter'],
  openGraph: {
    title: 'Paradrone Systems — Autonomous Emergency Response',
    description: 'Delivering life-saving equipment in minutes, not hours.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${montserrat.variable}`}>
      <body className="bg-white text-gray-900 font-sans antialiased">
        <ProgressBar />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
