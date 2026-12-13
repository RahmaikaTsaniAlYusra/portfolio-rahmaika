import { useEffect, useState } from 'react'

const LINKS = [
  { href: '#about', label: 'Biodata' },
  { href: '#projects', label: 'Karya' },
  { href: '#skills', label: 'Keahlian' },
  { href: '#certifications', label: 'Pencapaian' },
]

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
    <header className={`nav-outer${scrolled ? ' scrolled' : ''}`}>
      <nav className="nav-bar">
        <a className="brand" href="#">
          Portfolio<span className="brand-dot">.</span>
        </a>

        <div className="nav-right">
          <div className={`nav-links${open ? ' open' : ''}`}>
            {LINKS.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
          </div>

          <a className="nav-cta" href="#footer-contact">
            Kontak
          </a>

          <button
            type="button"
            className="mobile-btn"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>
        </div>
      </nav>
    </header>
  )
}