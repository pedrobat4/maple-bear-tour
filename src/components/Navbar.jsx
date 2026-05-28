import { useEffect, useState } from 'react'
import { NAV_LINKS, TOUR_URL, LOGO_IMG } from '../data.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/90 backdrop-blur-md border-b border-ink/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <a href="#topo" className="flex items-center gap-3">
          <span className={`rounded-lg overflow-hidden transition-all ${scrolled ? '' : 'bg-white p-1.5 shadow-md'}`}>
            <img src={LOGO_IMG} alt="Maple Bear Montes Claros" className="h-8 sm:h-9 w-auto object-contain" />
          </span>
          <span className={`hidden sm:inline font-display text-base tracking-tight ${scrolled ? 'text-ink' : 'text-white'}`}>
            Tour Virtual
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative text-sm font-medium tracking-tight transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[#CC1316] after:transition-all hover:after:w-full ${
                  scrolled ? 'text-ink/80 hover:text-ink' : 'text-white/90 hover:text-white'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={TOUR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#CC1316] hover:bg-[#A50F12] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors shadow-sm"
            >
              Ver o Tour
            </a>
          </li>
        </ul>

        <button
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-ink' : 'text-white'}`}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-cream border-t border-ink/10">
          <ul className="px-5 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-2.5 text-ink/80 font-medium hover:text-[#CC1316]">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={TOUR_URL} target="_blank" rel="noopener noreferrer" className="block text-center mt-2 bg-[#CC1316] text-white font-semibold px-5 py-3 rounded-full">
                Ver o Tour Virtual
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
