import logo from '@/assets/logo.webp'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#home"
      className={cn(
        'inline-flex shrink-0 rounded-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
        className,
      )}
    >
      <img
        src={logo}
        alt="Biashara Softwares home"
        width={280}
        height={85}
        className="h-9 w-auto md:h-10 lg:h-11"
      />
    </a>
  )
}
