import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Academia', href: '#cursos' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Nosotras', href: '#nosotras' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? 'bg-cream/95 backdrop-blur-sm border-b border-nude/60 py-4'
          : 'bg-transparent py-7'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex flex-col leading-none group">
          <span className="font-display text-2xl font-light tracking-[0.15em] text-dark-brown group-hover:text-gold transition-colors duration-500">
            Margarita
          </span>
          <span className="font-sans text-[9px] tracking-[0.45em] uppercase text-warm-gray mt-0.5">
            Giraldo · Nail Spa
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="font-sans text-[11px] tracking-[0.3em] uppercase text-warm-gray hover:text-gold transition-colors duration-400 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-500 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Desktop */}
        <a
          href="#reservar"
          className="hidden md:flex btn-primary text-[10px]"
        >
          Reservar cita
        </a>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className={`w-6 h-px bg-dark-brown transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2.5' : ''}`} />
          <span className={`w-6 h-px bg-dark-brown transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`w-6 h-px bg-dark-brown transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2.5' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-500 overflow-hidden ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-cream/98 border-t border-nude/40 px-6 py-8 flex flex-col gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-sans text-xs tracking-[0.3em] uppercase text-warm-gray hover:text-gold transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a href="#reservar" onClick={() => setMenuOpen(false)} className="btn-primary mt-2 self-start">
            Reservar cita
          </a>
        </div>
      </div>
    </nav>
  )
}
