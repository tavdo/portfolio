import { useLanguage } from '../hooks/useLanguage'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="relative z-10 border-t border-white/[0.06] py-10">
      <p className="text-center text-xs tracking-[0.08em] text-white/35">{t.footer.copyright}</p>
    </footer>
  )
}
