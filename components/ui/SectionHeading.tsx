import { cn } from '@/lib/utils'
import ScrollReveal from './ScrollReveal'

interface SectionHeadingProps {
  pill?: string
  title: string
  titleAccent?: string
  subtitle?: string
  centered?: boolean
  className?: string
}

export default function SectionHeading({
  pill,
  title,
  titleAccent,
  subtitle,
  centered = true,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(centered && 'text-center', 'max-w-3xl', centered && 'mx-auto', className)}>
      {pill && (
        <ScrollReveal delay={0}>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-brand-pale text-brand border border-brand/20 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-pale0 inline-block" />
            {pill}
          </span>
        </ScrollReveal>
      )}
      <ScrollReveal delay={0.1}>
        <h2 className="font-display font-bold leading-tight tracking-tight text-gray-900 text-3xl sm:text-4xl lg:text-5xl">
          {title}
          {titleAccent && <span className="gradient-text"> {titleAccent}</span>}
        </h2>
      </ScrollReveal>
      {subtitle && (
        <ScrollReveal delay={0.2}>
          <p className="mt-4 text-base lg:text-lg leading-relaxed text-gray-500">{subtitle}</p>
        </ScrollReveal>
      )}
    </div>
  )
}
