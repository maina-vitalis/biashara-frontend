import { cn } from '@/lib/utils'
import { activeHref, navLinks } from '../data/nav-links'

export function DesktopNav() {
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-2 xl:gap-4">
        {navLinks.map((link) => {
          const isActive = link.href === activeHref
          return (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'rounded-md px-3 py-2 text-[17px] font-medium transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-primary',
                )}
              >
                {link.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
