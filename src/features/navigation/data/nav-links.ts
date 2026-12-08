import type { NavLink } from '../types'

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

/** The page we're on. No router, so Home is always current. */
export const activeHref = '#home'

export const quoteCta: NavLink = { label: 'Get a quote', href: '#contact' }
