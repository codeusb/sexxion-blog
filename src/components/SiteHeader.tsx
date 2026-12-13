import { useEffect, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { GitHubAvatar } from './GitHubAvatar'
import { GITHUB_AVATAR_URL } from '../lib/github'

type SiteHeaderProps = {
  activePage: 'home' | 'about'
  onNavigateAbout: () => void
  onNavigateHome: () => void
  onToggleTheme: () => void
  theme: 'light' | 'dark'
}

type NavItem = {
  key: 'home' | 'about'
  label: string
  icon: ReactNode
}

const NAV_ITEMS: NavItem[] = [
  { key: 'home', label: '首页', icon: <HomeIcon /> },
  { key: 'about', label: '关于', icon: <PersonIcon /> },
]

export function SiteHeader({
  activePage,
  onNavigateAbout,
  onNavigateHome,
  onToggleTheme,
  theme,
}: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) {
      return
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMenuOpen])

  const navigate = (key: NavItem['key']) => {
    setIsMenuOpen(false)
    if (key === 'about') {
      onNavigateAbout()
      return
    }
    onNavigateHome()
  }

  return (
    <header className="topbar">
      <div className="topbar__inner">
        <button
          className="topbar__brand"
          onClick={onNavigateHome}
          type="button"
        >
          sexxion
          <span className="topbar__brand-dot" aria-hidden="true">
            .
          </span>
        </button>

        <nav className="topbar__nav" aria-label="主导航">
          {NAV_ITEMS.map((item) => (
            <button
              className={`topbar__link${
                activePage === item.key ? ' topbar__link--active' : ''
              }`}
              key={item.key}
              onClick={() => navigate(item.key)}
              type="button"
            >
              <span className="topbar__link-icon" aria-hidden="true">
                {item.icon}
              </span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="topbar__actions">
          <button
            aria-label={theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
            className="topbar__icon"
            onClick={onToggleTheme}
            title={theme === 'dark' ? '浅色模式' : '深色模式'}
            type="button"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            aria-label="打开关于页"
            className="topbar__icon topbar__avatar"
            onClick={onNavigateAbout}
            type="button"
          >
            <GitHubAvatar className="topbar__avatar-img" src={GITHUB_AVATAR_URL} />
          </button>
        </div>
      </div>

      <div
        className={`nav-fab__scrim${
          isMenuOpen ? ' nav-fab__scrim--open' : ''
        }`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />
      <div className={`nav-fab${isMenuOpen ? ' nav-fab--open' : ''}`}>
        <ul className="nav-fab__menu" id="mobile-nav">
          {NAV_ITEMS.map((item, index) => (
            <li key={item.key}>
              <button
                className={`nav-fab__item${
                  activePage === item.key ? ' nav-fab__item--active' : ''
                }`}
                onClick={() => navigate(item.key)}
                style={{ '--i': index } as CSSProperties}
                type="button"
              >
                <span className="nav-fab__item-icon" aria-hidden="true">
                  {item.icon}
                </span>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
        <button
          aria-controls="mobile-nav"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? '关闭导航' : '打开导航'}
          className="nav-fab__toggle"
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
        >
          {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </header>
  )
}

function HomeIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="18"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
      width="18"
    >
      <path d="M4 10.4 12 4l8 6.4V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z" />
    </svg>
  )
}

function PersonIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="18"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
      width="18"
    >
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c0-3.6 3.1-5.5 7-5.5s7 1.9 7 5.5" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="18"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
      width="18"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="18"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
      width="18"
    >
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="22"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="22"
    >
      <path d="M5 7h14M5 12h14M5 17h14" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="22"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="22"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}
