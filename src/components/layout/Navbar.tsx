'use client'

import { ListIcon, XIcon } from '@phosphor-icons/react'
import Link from 'next/link'

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'

import Container from '@/components/layout/Container'
import ThemeToggle from '@/components/theme/ThemeToggle'

import { profile } from '@/config/profile'
import { getNavigationItems } from '@/config/navigation'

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
  const [isMobileMenuOpen, setIsMobileMenuOpen] =
    useState(false)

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

    document.addEventListener('keydown', handleKeyDown)

    return (): void => {
      document.removeEventListener(
        'keydown',
        handleKeyDown,
      )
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
      className="
        sticky top-0 z-50 w-full
        border-b border-border/40
        bg-background
      "
    >
      <Container>
        <div
          className="
            flex h-16 items-center justify-between
            gap-4 lg:h-20
          "
        >
          <Link
            href={getLocalePath(locale)}
            aria-label={`${profile.shortName} — ${navigation.home}`}
            onClick={closeMobileMenu}
            className="
              shrink-0 font-heading text-lg
              font-bold tracking-tight
            "
          >
            {profile.shortName}
            <span
              aria-hidden="true"
              className="text-primary"
            >
              .
            </span>
          </Link>

          <nav
            aria-label={navigation.accessibilityLabel}
            className="hidden items-center gap-6 lg:flex"
          >
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="
                  text-sm font-medium text-muted
                  transition-colors hover:text-accent
                  motion-reduce:transition-none
                "
              >
                {item.label}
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
                isMobileMenuOpen
                  ? navigation.closeMenu
                  : navigation.openMenu
              }
              onClick={toggleMobileMenu}
              className="
                flex h-11 w-11 items-center
                justify-center rounded-button
                hover:bg-surface lg:hidden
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
          className="border-t border-border/40 py-4 lg:hidden"
        >
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMobileMenu}
              className="
                flex min-h-11 items-center rounded-button
                px-3 text-sm font-medium text-muted
                hover:bg-surface hover:text-accent
              "
            >
              {item.label}
            </a>
          ))}
        </nav>
      </Container>
    </header>
  )
}