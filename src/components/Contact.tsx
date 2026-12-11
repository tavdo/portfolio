import { useState, type FormEvent } from 'react'
import { GithubIcon, InstagramIcon, LinkedinIcon } from './icons'
import { useLanguage } from '../hooks/useLanguage'
import { socials } from '../data/site'
import SectionHeading from './SectionHeading'
import GlassCard from './GlassCard'

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export default function Contact() {
  const { t } = useLanguage()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const validate = (): FormErrors => {
    const errs: FormErrors = {}
    if (!form.name.trim()) errs.name = t.contact.nameError
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = t.contact.emailError
    if (form.message.trim().length < 10) errs.message = t.contact.messageError
    return errs
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setStatus('sending')
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': 'contact',
          name: form.name,
          email: form.email,
          message: form.message,
        }).toString(),
      })
      if (!res.ok) throw new Error('Submit failed')
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 5000)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  return (
    <section id="contact" className="relative z-10 overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-white/[0.04] blur-3xl animate-smoke" />
        <div className="absolute right-0 top-32 h-96 w-96 rounded-full bg-slate-400/[0.07] blur-3xl animate-smoke [animation-delay:-7s]" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-zinc-300/[0.05] blur-3xl animate-smoke [animation-delay:-12s]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeading
          overline={t.contact.overline}
          words={[
            { text: t.contact.heading, variant: 'solid' },
            { text: t.contact.accent, variant: 'italic' },
          ]}
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <p data-reveal className="max-w-md text-lg text-white/50">
              {t.contact.subtitle}
            </p>
            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              <a href={socials.github} target="_blank" rel="noopener noreferrer" className="btn-ghost-pill inline-flex items-center gap-2">
                <GithubIcon size={13} /> GitHub
              </a>
              <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="btn-ghost-pill inline-flex items-center gap-2">
                <InstagramIcon size={13} /> Instagram
              </a>
              <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost-pill inline-flex items-center gap-2">
                <LinkedinIcon size={13} /> LinkedIn
              </a>
            </div>

            <form
              name="contact"
              method="POST"
              data-netlify="true"
              onSubmit={handleSubmit}
              className="mt-10 space-y-4"
              noValidate
            >
              <input type="hidden" name="form-name" value="contact" />
              <input
                type="text"
                name="name"
                placeholder={t.contact.name}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={`input-glass ${errors.name ? 'input-error' : ''}`}
                aria-invalid={!!errors.name}
              />
              {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
              <input
                type="email"
                name="email"
                placeholder={t.contact.email}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={`input-glass ${errors.email ? 'input-error' : ''}`}
                aria-invalid={!!errors.email}
              />
              {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
              <textarea
                name="message"
                placeholder={t.contact.message}
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`input-glass resize-none ${errors.message ? 'input-error' : ''}`}
                aria-invalid={!!errors.message}
              />
              {errors.message && <p className="text-xs text-red-400">{errors.message}</p>}
              {status === 'success' && <p className="text-sm text-green-400">{t.contact.success}</p>}
              {status === 'error' && <p className="text-sm text-red-400">{t.contact.error}</p>}
              <button type="submit" className="btn-ghost-pill">
                {status === 'sending' ? t.contact.sending : t.contact.send}
              </button>
            </form>
          </div>

          <GlassCard hover={false} className="p-8 md:p-10">
            <dl data-reveal className="space-y-8">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.22em] text-white/35">{t.contact.email}</dt>
                <dd className="mt-2 break-all text-lg text-white md:text-xl">
                  <a href={socials.email} className="hover:text-white/70">
                    {socials.emailLabel}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.22em] text-white/35">{t.contact.location}</dt>
                <dd className="mt-2 text-xl text-white">{t.contact.location}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.22em] text-white/35">{t.contact.elsewhere}</dt>
                <dd className="mt-3 flex flex-wrap gap-3">
                  <a href={socials.github} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white">
                    GitHub
                  </a>
                  <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white">
                    Instagram
                  </a>
                  <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white">
                    LinkedIn
                  </a>
                  <a href={socials.photography} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white">
                    {t.nav.photo}
                  </a>
                </dd>
              </div>
            </dl>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}
