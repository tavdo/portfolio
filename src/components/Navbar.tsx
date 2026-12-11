import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { scrollToHash } from '../hooks/useLenis'

const navLinks = [
  { key: 'home' as const, href: '#home' },
  { key: 'about' as const, href: '#about' },
  { key: 'education' as const, href: '#education' },
  { key: 'experience' as const, href: '#experience' },
  { key: 'projects' as const, href: '#projects' },
  { key: 'photography' as const, href: '#photography' },
  { key: 'contact' as const, href: '#contact' },
]

interface NavbarProps {
  revealed: boolean
}

export default function Navbar({ revealed }: NavbarProps) {
  const { t, lang, toggle } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const listRef = useRef<HTMLUListElement>(null)
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const [bar, setBar] = useState({ x: 0, w: 0 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const ids = navLinks.map((link) => link.href.slice(1))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    const list = listRef.current
    const link = linkRefs.current[active]
    if (!list || !link) return
    const listBox = list.getBoundingClientRect()
    const linkBox = link.getBoundingClientRect()
    setBar({ x: linkBox.left - listBox.left, w: linkBox.width })
  }, [active, lang, revealed])

  const go = (href: string) => {
    scrollToHash(href)
    setMenuOpen(false)
  }

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,opacity,background-color] duration-700 ${
        revealed ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0 pointer-events-none'
      } ${scrolled || menuOpen ? 'bg-[#050505]/80 backdrop-blur-xl' : 'bg-transparent'}`}
    >
      <div className="flex items-center justify-between gap-4 px-5 py-5 md:px-10">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            go('#home')
          }}
          className="shrink-0 whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.22em] text-white md:text-sm"
        >
          Temo Tavdgiridze
        </a>

        <ul
          ref={listRef}
          className="relative ml-4 hidden min-w-0 flex-1 items-center justify-end gap-3 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] lg:flex xl:gap-5 [&::-webkit-scrollbar]:hidden"
        >
          {navLinks.map((link) => (
            <li key={link.key} className="shrink-0">
              <a
                ref={(node) => {
                  linkRefs.current[link.href] = node
                }}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(link.href)
                }}
                className={`whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.14em] transition-colors xl:text-[10px] xl:tracking-[0.18em] ${
                  active === link.href ? 'text-white' : 'text-white/55 hover:text-white'
                }`}
              >
                {t.nav[link.key]}
              </a>
            </li>
          ))}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 h-px bg-white transition-[transform,width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: bar.w, transform: `translateX(${bar.x}px)` }}
          />
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            className="px-2 py-1 text-[11px] uppercase tracking-[0.18em] text-white/55 hover:text-white"
            aria-label="Toggle language"
          >
            {lang === 'en' ? 'KA' : 'EN'}
          </button>
          <button
            className="text-white lg:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="flex flex-col items-center gap-6 bg-[#050505] py-10 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              onClick={(e) => {
                e.preventDefault()
                go(link.href)
              }}
              className="text-xl font-semibold uppercase tracking-[0.18em] text-white"
            >
              {t.nav[link.key]}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
