import { useRef, type ReactNode } from 'react'
import { useGsapReveal } from '../hooks/useGsapReveal'

interface SectionWrapperProps {
  id?: string
  children: ReactNode
  className?: string
}

export default function SectionWrapper({ id, children, className = '' }: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null)
  useGsapReveal(ref)

  return (
    <section
      id={id}
      ref={ref}
      className={`relative z-10 mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32 ${className}`}
    >
      {children}
    </section>
  )
}
