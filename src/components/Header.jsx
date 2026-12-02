import { useEffect, useRef, useState } from 'react'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#work', label: 'Work' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#problem-solving', label: 'Problem Solving' },
  { href: '#contact', label: 'Contact' },
]

const iconButton =
  'flex h-9 w-9 items-center justify-center rounded-full border border-[var(--card-border)] bg-[var(--card-bg)] text-[var(--heading)] transition-colors hover:border-[var(--accent)]/50'

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}

function useTheme() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('theme')
    const prefersDark =
      saved === 'dark' ||
      (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)

    setIsDark(prefersDark)
    document.documentElement.dataset.theme = prefersDark ? 'dark' : 'light'
  }, [])

  function toggle() {
    setIsDark((prev) => {
      const next = !prev

      document.documentElement.dataset.theme = next ? 'dark' : 'light'
      localStorage.setItem('theme', next ? 'dark' : 'light')

      return next
    })
  }

  return [isDark, toggle]
}

function useClickOutside(ref, active, onOutsideClick) {
  useEffect(() => {
    if (!active) return

    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        onOutsideClick()
      }
    }

    document.addEventListener('mousedown', handleClick)
    document.addEventListener('touchstart', handleClick)

    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('touchstart', handleClick)
    }
  }, [active, ref, onOutsideClick])
}

export default function Header() {
  const [isDark, toggleTheme] = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useClickOutside(menuRef, menuOpen, () => setMenuOpen(false))

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--card-border)] bg-[var(--bg)]/80 backdrop-blur-md">
      <div className="flex items-center justify-between px-6 py-4 sm:px-[calc((100vw-1120px)/2+1.5rem)]">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className={iconButton}
        >
          {isDark ? <SunIcon /> : <MoonIcon />}
        </button>

        <nav className="hidden gap-8 text-sm text-[var(--muted)] sm:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[var(--heading)] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="relative sm:hidden" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            className={iconButton}
          >
            <MenuIcon />
          </button>

          {menuOpen && (
            <nav className="absolute right-0 top-full mt-2 flex w-36 flex-col gap-1 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-1.5 text-sm text-[var(--muted)] shadow-lg">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2 hover:bg-[var(--bg)] hover:text-[var(--heading)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </div>
    </header>
  )
}
