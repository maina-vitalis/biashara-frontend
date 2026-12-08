import type { ComponentProps } from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

/** A list item with a lavender tick. Render it inside a <ul>. */
export function CheckItem({ className, children, ...props }: ComponentProps<'li'>) {
  return (
    <li className={cn('flex items-center gap-3', className)} {...props}>
      <span
        aria-hidden="true"
        className="grid size-5 shrink-0 place-items-center rounded-full bg-secondary text-primary"
      >
        <Check className="size-3" strokeWidth={3} />
      </span>
      <span>{children}</span>
    </li>
  )
}
