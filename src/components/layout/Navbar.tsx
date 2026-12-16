'use client'

import { ListIcon, XIcon } from '@phosphor-icons/react'
import Link from 'next/link'

import { useEffect, useRef, useState, type ReactNode } from 'react'

import Container from '@/components/layout/Container'
import ThemeToggle from '@/components/theme/ThemeToggle'

import { profile } from '@/config/profile'
import { getNavigationItems } from '@/config/navigation'
import useScrollSpy from '@/components/layout/useScrollSpy'

import {
  getAlternativeLocale,
  getHtmlLang,
  getLocalePath,
  type Locale,
} from '@/i18n/config'

import { setLocalePreference } from '@/i18n/preferences'
import type { Dictionary } from '@/i18n/types'

type NavbarProps = Readonly<{
  navigation: Dictionary['navigation']
  theme: Dictionary['theme']
  locale: Locale
}>

export default function Navbar({
  navigation,
  theme,
  locale,
}: NavbarProps): ReactNode {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const headerRef = useRef<HTMLElement>(null)
  const rowRef = useRef<HTMLDivElement>(null)
  const { activeHref, isScrolled } = useScrollSpy(rowRef)

  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const navigationItems = getNavigationItems(navigation)

  const alternativeLocale = getAlternativeLocale(locale)

  useEffect((): (() => void) | undefined => {
    if (!isMobileMenuOpen) {
      return
    }

    function handleKeyDown(event: KeyboardEvent): void {
      if (event.key !== 'Escape') {
        return
      }

      event.preventDefault()

      setIsMobileMenuOpen(false)
      menuButtonRef.current?.focus()
    }

    function handlePointerDown(event: PointerEvent): void {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setIsMobileMenuOpen(false)
      }
    }

    const desktop = window.matchMedia('(min-width: 80rem)')
    function handleDesktopChange(): void {
      if (desktop.matches) setIsMobileMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    desktop.addEventListener('change', handleDesktopChange)
    handleDesktopChange()

    return (): void => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
      desktop.removeEventListener('change', handleDesktopChange)
    }
  }, [isMobileMenuOpen])

  function toggleMobileMenu(): void {
    setIsMobileMenuOpen((current) => !current)
  }

  function closeMobileMenu(): void {
    setIsMobileMenuOpen(false)
  }

  function handleLocaleChange(): void {
    setLocalePreference(alternativeLocale)
    closeMobileMenu()
  }

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-md transition-shadow duration-200 motion-reduce:transition-none ${isScrolled ? 'shadow-sm' : ''}`}
    >
      <Container>
        <div
          ref={rowRef}
          className={`flex h-16 items-center justify-between gap-4 transition-[height] duration-200 motion-reduce:transition-none ${isScrolled ? 'xl:h-16' : 'xl:h-20'}`}
        >
          <a
            href="#home"
            aria-current={activeHref === '#home' ? 'location' : undefined}
            aria-label={`${profile.shortName} — ${navigation.home}`}
            onClick={closeMobileMenu}
            className="
              shrink-0 font-heading text-lg
              font-bold tracking-tight
            "
          >
            {profile.shortName}
            <span aria-hidden="true" className="text-primary">
              .
            </span>
          </a>

          <nav
            aria-label={navigation.accessibilityLabel}
            className="hidden items-center gap-5 xl:flex"
          >
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={activeHref === item.href ? 'location' : undefined}
                className="relative flex min-h-11 items-center whitespace-nowrap text-sm font-medium text-muted transition-colors hover:text-accent aria-[current=location]:text-accent motion-reduce:transition-none"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-1 h-0.5 origin-left rounded-full bg-primary transition-transform duration-200 motion-reduce:transition-none ${activeHref === item.href ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={getLocalePath(alternativeLocale)}
              hrefLang={getHtmlLang(alternativeLocale)}
              aria-label={navigation.language}
              title={navigation.language}
              onClick={handleLocaleChange}
              className="
                flex h-11 min-w-11 items-center
                justify-center rounded-button
                text-sm font-semibold
                hover:bg-surface
              "
            >
              {alternativeLocale.toUpperCase()}
            </Link>

            <ThemeToggle labels={theme} />

            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                isMobileMenuOpen ? navigation.closeMenu : navigation.openMenu
              }
              onClick={toggleMobileMenu}
              className="
                flex h-11 w-11 items-center
                justify-center rounded-button
                hover:bg-surface xl:hidden
              "
            >
              {isMobileMenuOpen ? (
                <XIcon size={24} aria-hidden="true" />
              ) : (
                <ListIcon size={24} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <nav
          id="mobile-navigation"
          aria-label={navigation.accessibilityLabel}
          hidden={!isMobileMenuOpen}
          className="max-h-[calc(100dvh-4rem)] space-y-1 overflow-y-auto border-t border-border/40 py-4 motion-safe:transition-opacity motion-safe:starting:opacity-0 xl:hidden"
        >
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMobileMenu}
              aria-current={activeHref === item.href ? 'location' : undefined}
              className="flex min-h-11 items-center rounded-button px-3 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-accent aria-[current=location]:bg-surface aria-[current=location]:text-accent motion-reduce:transition-none"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </Container>
    </header>
  )
}
