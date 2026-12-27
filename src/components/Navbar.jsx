import { useEffect, useState } from 'react'
import { navigation } from '../data/navigation'
import { profile } from '../data/profile'

function Navbar() {
  // Tracks which section id is currently active while scrolling.
  const [activeSection, setActiveSection] = useState('home')
  // Tracks whether the page has scrolled past 20px to make the navbar more opaque.
  const [scrolled, setScrolled] = useState(false)
  // Tracks whether the mobile dropdown menu is open.
  const [menuOpen, setMenuOpen] = useState(false)

  // Updates active section and scrolled state when the user scrolls the page.
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      const scrollPosition = window.scrollY + 120
      let currentSection = navigation[0]?.id || 'home'

      for (let i = 0; i < navigation.length; i += 1) {
        const section = document.getElementById(navigation[i].id)
        if (section && section.offsetTop <= scrollPosition) {
          currentSection = navigation[i].id
        }
      }

      setActiveSection(currentSection)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Closes the mobile menu when the Escape key is pressed.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  // Closes the mobile menu when the viewport widens to desktop size (768px+).
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const handleLinkClick = (id) => {
    setActiveSection(id)
    setMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full border-b backdrop-blur-md transition-all duration-300 motion-reduce:transition-none ${scrolled
          ? 'border-accent/20 bg-bg/90 shadow-lg shadow-bg/60'
          : 'border-border bg-bg/70'
        }`}
    >
      <nav
        aria-label="Main"
        className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          className="rounded-sm font-heading text-2xl font-bold tracking-wide text-accent transition-colors duration-200 hover:text-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {profile.name}.
        </a>

        <ul className="hidden items-center gap-7 md:absolute md:left-1/2 md:flex md:-translate-x-1/2">
          {navigation.map((item) => {
            const isActive = activeSection === item.id

            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => handleLinkClick(item.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`rounded-sm font-body text-[15px] transition-colors duration-200 hover:text-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${isActive ? 'text-text' : 'text-muted'
                    }`}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-accent transition-colors duration-200 hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
        >
          <span className="relative block h-4 w-6" aria-hidden="true">
            <span
              className={`absolute left-0 top-0 h-0.5 w-6 rounded-full bg-accent transition-all duration-300 ease-out motion-reduce:transition-none ${menuOpen ? 'translate-y-[7px] rotate-45' : ''
                }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-0.5 w-6 rounded-full bg-accent transition-all duration-300 ease-out motion-reduce:transition-none ${menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
            />
            <span
              className={`absolute left-0 bottom-0 h-0.5 w-6 rounded-full bg-accent transition-all duration-300 ease-out motion-reduce:transition-none ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''
                }`}
            />
          </span>
        </button>
      </nav>

      <div
        id="mobile-nav-menu"
        aria-hidden={!menuOpen}
        className={`absolute top-full left-0 right-0 rounded-b-2xl border-b border-border bg-bg/90 shadow-lg shadow-bg/60 backdrop-blur-md transition-all duration-300 ease-out motion-reduce:transition-none md:hidden ${menuOpen
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-2 opacity-0 pointer-events-none'
          }`}
      >
        <ul className="flex flex-col px-6 py-4">
          {navigation.map((item, index) => {
            const isActive = activeSection === item.id

            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => handleLinkClick(item.id)}
                  tabIndex={menuOpen ? undefined : -1}
                  aria-current={isActive ? 'true' : undefined}
                  style={{ transitionDelay: menuOpen ? `${index * 50}ms` : '0ms' }}
                  className={`block rounded-sm py-3 font-body text-[15px] hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${isActive ? 'text-text' : 'text-muted'
                    } ${menuOpen
                      ? 'translate-y-0 opacity-100 transition-all duration-300 ease-out motion-reduce:transition-none'
                      : 'translate-y-2 opacity-0 transition-none'
                    }`}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </header>
  )
}

export default Navbar
