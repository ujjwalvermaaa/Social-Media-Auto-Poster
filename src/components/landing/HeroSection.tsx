import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CircleUserRound, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home', href: '#', active: true },
  { label: 'Features', href: '#features', active: false },
  { label: 'Platforms', href: '#platforms', active: false },
] as const

function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 256 256"
      fill="white"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Social Media Auto-Poster"
    >
      <path d="M 128 128 C 198.692 128 256 185.308 256 256 L 151.883 256 C 149.812 220.307 120.213 192 84 192 C 47.787 192 18.188 220.307 16.117 256 L 0 256 C 0 185.308 57.308 128 128 128 Z M 104.117 0 C 106.188 35.694 135.787 64 172 64 C 208.213 64 237.812 35.694 239.883 0 L 256 0 C 256 70.692 198.692 128 128 128 C 57.308 128 0 70.692 0 0 Z" />
    </svg>
  )
}

function DotPatternIcon() {
  const positions = [
    [2, 2],
    [8, 2],
    [14, 2],
    [2, 8],
    [8, 8],
    [14, 8],
    [2, 14],
    [8, 14],
    [14, 14],
  ]

  return (
    <div className="relative mb-2 h-5 w-5" aria-hidden>
      {positions.map(([left, top], i) => (
        <span
          key={i}
          className="absolute bg-white/60"
          style={{ left, top, width: 2.5, height: 2.5 }}
        />
      ))}
    </div>
  )
}

function CheckerGridIcon() {
  const cells = Array.from({ length: 9 }, (_, i) => {
    const row = Math.floor(i / 3)
    const col = i % 3
    return (row + col) % 2 === 0
  })

  return (
    <div className="mb-2 grid w-fit grid-cols-3 gap-[2px]" aria-hidden>
      {cells.map((filled, i) => (
        <span
          key={i}
          className={`h-1 w-1 rounded-[1px] ${filled ? 'bg-white/60' : 'bg-white/0'}`}
        />
      ))}
    </div>
  )
}

export function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <section className="relative h-screen w-full overflow-hidden font-sans">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/assets/hero-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-black/20" />

      <nav className="relative z-20 flex items-center justify-between px-5 pt-6 sm:px-8 sm:pt-8 md:px-16 lg:px-20">
        <Link to="/" className="shrink-0" aria-label="Social Media Auto-Poster home">
          <Logo className="h-8 w-8 md:h-9 md:w-9" />
        </Link>

        <div className="liquid-glass absolute left-1/2 top-6 hidden -translate-x-1/2 rounded-full px-8 py-3 sm:top-8 md:flex">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`text-sm font-medium transition-opacity duration-300 ${
                    link.active ? 'text-white' : 'text-white/70 hover:opacity-100'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Link
          to="/login"
          className="liquid-glass hidden h-10 w-10 items-center justify-center rounded-full md:flex"
          aria-label="Account"
        >
          <CircleUserRound className="h-5 w-5 text-white/80" strokeWidth={1.5} />
        </Link>

        <button
          type="button"
          className="liquid-glass relative z-50 flex h-10 w-10 items-center justify-center rounded-full md:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Menu
            className={`absolute h-5 w-5 text-white transition duration-300 ${
              menuOpen ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
            }`}
            strokeWidth={1.5}
          />
          <X
            className={`absolute h-5 w-5 text-white transition duration-300 ${
              menuOpen ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-0 opacity-0'
            }`}
            strokeWidth={1.5}
          />
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-10 flex flex-col items-center justify-center gap-8 bg-black/80 backdrop-blur-xl transition-opacity duration-500 ease-out md:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          className={`flex flex-col items-center gap-8 transition-transform duration-500 ease-out ${
            menuOpen ? 'translate-y-0' : '-translate-y-8'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={closeMenu}
              className={`text-2xl font-medium ${link.active ? 'text-white' : 'text-white/70'}`}
            >
              {link.label}
            </a>
          ))}
          <Link to="/login" onClick={closeMenu} className="mt-4 flex items-center gap-3">
            <div className="liquid-glass flex h-10 w-10 items-center justify-center rounded-full">
              <CircleUserRound className="h-5 w-5 text-white/80" strokeWidth={1.5} />
            </div>
            <span className="text-sm font-light text-white/60">Account</span>
          </Link>
        </div>
      </div>

      <div
        className={`relative z-10 flex h-[calc(100vh-5.5rem)] flex-col justify-between px-5 pb-8 transition-opacity duration-500 sm:px-8 sm:pb-10 md:pointer-events-auto md:px-16 md:opacity-100 lg:px-20 ${
          menuOpen ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <div className="mt-14 max-w-2xl sm:mt-20 md:mt-28">
          <div className="liquid-glass mb-5 inline-flex items-center rounded-full px-3 py-1.5 sm:mb-6 sm:px-4 sm:py-2">
            <span className="text-xs font-light text-white/80 sm:text-sm">
              schedule once, publish everywhere
            </span>
          </div>

          <h1
            className="text-4xl font-normal leading-[1.05] text-white sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ letterSpacing: '-0.05em' }}
          >
            Post Everywhere
            <br />
            Automatically
          </h1>

          <p className="mt-4 text-sm font-light text-white/70 sm:mt-5 sm:text-base md:text-lg">
            One dashboard. Every platform. Zero busywork.
          </p>

          <Link
            to="/register"
            className="liquid-glass mt-6 inline-flex rounded-full px-6 py-3 text-sm font-medium text-white transition duration-300 hover:bg-white/10 sm:mt-8 sm:px-7 sm:py-3.5"
          >
            Start Auto-Posting
          </Link>
        </div>

        <div className="flex items-end gap-6 sm:gap-10 md:gap-16">
          <div>
            <DotPatternIcon />
            <p className="text-xl font-normal text-white sm:text-2xl md:text-3xl">10+ Platforms</p>
            <p className="text-xs font-light text-white/60 sm:text-sm">Connected Networks</p>
          </div>
          <div>
            <CheckerGridIcon />
            <p className="text-xl font-normal text-white sm:text-2xl md:text-3xl">24/7 Sync</p>
            <p className="text-xs font-light text-white/60 sm:text-sm">Automated Publishing</p>
          </div>
        </div>
      </div>
    </section>
  )
}
