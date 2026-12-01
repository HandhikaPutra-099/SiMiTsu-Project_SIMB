import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { navIndicatorSpring } from '../../motion/motionVariants'
import { isReducedMotion } from '../../motion/gsapSetup'

const navLinks = [
  { name: 'Beranda', path: '/', sectionId: '', order: '01' },
  { name: 'Gempa Terkini', path: '/gempa', sectionId: '', order: '02' },
  { name: 'Penyebab', path: '/', sectionId: 'penyebab', order: '03' },
  { name: 'Simulasi', path: '/', sectionId: 'simulasi', order: '04' },
  { name: 'Peta', path: '/peta', sectionId: '', order: '05' },
  { name: 'Riwayat', path: '/riwayat', sectionId: '', order: '06' },
  { name: 'Mitigasi', path: '/', sectionId: 'mitigasi', order: '07' },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      if (location.pathname === '/') {
        const sections = ['penyebab', 'simulasi', 'mitigasi']
        let current = ''
        for (const sec of sections) {
          const el = document.getElementById(sec)
          if (el) {
            const rect = el.getBoundingClientRect()
            if (rect.top <= 140 && rect.bottom >= 140) {
              current = sec
              break
            }
          }
        }
        setActiveSection(current)
      } else {
        setActiveSection('')
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  // Scroll to anchor after navigation if hash exists
  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const id = location.hash.replace('#', '')
      const timer = setTimeout(() => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [location.pathname, location.hash])

  const handleNavClick = (e, item) => {
    setMobileMenuOpen(false)
    if (item.sectionId) {
      e.preventDefault()
      if (location.pathname !== '/') {
        navigate(`/#${item.sectionId}`)
      } else {
        const el = document.getElementById(item.sectionId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      }
    } else if (item.path === '/' && location.pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const isLinkActive = (item) => {
    if (item.path === '/gempa') return location.pathname === '/gempa'
    if (item.path === '/peta') return location.pathname === '/peta'
    if (item.path === '/riwayat') return location.pathname === '/riwayat'
    if (location.pathname === '/') {
      if (item.sectionId) {
        return activeSection === item.sectionId
      }
      return activeSection === ''
    }
    return false
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 border-b ${scrolled
          ? 'bg-[#0a0e1a]/95 backdrop-blur-md border-[#1e293b] shadow-md shadow-black/40'
          : 'bg-[#0a0e1a]/90 backdrop-blur-sm border-[#1e293b]/70'
        }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 h-16">
        {/* Brand / Logo */}
        <Link
          to="/"
          onClick={(e) => {
            if (location.pathname === '/') {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
          }}
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0e1a] rounded-lg p-1"
          aria-label="SiMiTsu - Beranda"
        >
          <div className="w-8 h-8 rounded-lg bg-[#111827] border border-[#1e293b] flex items-center justify-center group-hover:border-[#0ea5e9]/70 transition-colors">
            <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" aria-hidden="true">
              <path d="M2 20 Q7 10 14 16 Q21 22 26 10" stroke="#0ea5e9" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <path d="M2 24 Q8 14 14 20 Q20 26 26 14" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6" />
              <circle cx="14" cy="8" r="3" fill="#f97316" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-extrabold text-lg tracking-tight leading-none group-hover:text-[#0ea5e9] transition-colors">
              SiMi<span className="text-[#0ea5e9]">Tsu</span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi Utama">
          {navLinks.map((item) => {
            const active = isLinkActive(item)
            return (
              <Link
                key={item.name}
                to={item.sectionId ? `/#${item.sectionId}` : item.path}
                onClick={(e) => handleNavClick(e, item)}
                className={`relative px-3.5 py-1.5 rounded-md text-xs font-semibold tracking-wide transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0e1a] ${active
                    ? 'text-white bg-[#111827] border border-[#0ea5e9]/50 shadow-sm'
                    : 'text-[#94a3b8] hover:text-[#e2e8f0] hover:bg-[#111827]/60'
                  }`}
                aria-current={active ? 'page' : undefined}
              >
                {item.name}
                {active && (
                  <motion.span
                    layoutId="navActiveIndicator"
                    className="absolute bottom-[-1px] left-3 right-3 h-[2px] bg-[#0ea5e9] rounded-full"
                    transition={isReducedMotion() ? { duration: 0 } : navIndicatorSpring}
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Mobile menu toggle */}
        <motion.button
          type="button"
          whileTap={isReducedMotion() ? undefined : { scale: 0.92 }}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#94a3b8] hover:text-[#e2e8f0] hover:bg-[#111827] rounded-lg border border-[#1e293b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ea5e9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0e1a]"
          aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-menu"
        >
          {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </motion.button>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Navigasi Mobile"
            initial={isReducedMotion() ? { opacity: 0 } : { opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={isReducedMotion() ? { opacity: 0 } : { opacity: 0, height: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#0a0e1a] border-b border-[#1e293b] px-4 py-3 divide-y divide-[#1e293b]/60 shadow-2xl overflow-hidden"
          >
            <div className="py-2 space-y-1">
              {navLinks.map((item) => {
                const active = isLinkActive(item)
                return (
                  <Link
                    key={item.name}
                    to={item.sectionId ? `/#${item.sectionId}` : item.path}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${active
                        ? 'text-white bg-[#111827] border border-[#0ea5e9]/40 font-semibold'
                        : 'text-[#94a3b8] hover:text-[#e2e8f0] hover:bg-[#111827]/50'
                      }`}
                    aria-current={active ? 'page' : undefined}
                  >
                    <span>{item.name}</span>
                    <span className="font-mono text-xs text-[#64748b]">{item.order}</span>
                  </Link>
                )
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
