import { cycleSuffix, formatKes } from '../lib/format-price'
import type { BillingCycle, Plan } from '../types'

type PriceDisplayProps = {
  plan: Plan
  cycle: BillingCycle
}

/** The large price for the selected cycle, with the other cycle as a hint below. */
export function PriceDisplay({ plan, cycle }: PriceDisplayProps) {
  if (plan.pricing === 'quote') {
    return (
      <div>
        <p className="text-4xl font-extrabold tracking-tight">{plan.quote.headline}</p>
        <p className="mt-1.5 text-sm text-muted-foreground">{plan.quote.note}</p>
      </div>
    )
  }

  const otherCycle: BillingCycle = cycle === 'one-off' ? 'monthly' : 'one-off'
  const other = `${formatKes(plan.price[otherCycle])}${otherCycle === 'monthly' ? '/month' : ' one-off'}`

  return (
    <div>
      <p className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-4xl font-extrabold tracking-tight">
          {formatKes(plan.price[cycle])}
        </span>
        <span className="font-medium text-muted-foreground">{cycleSuffix(cycle)}</span>
      </p>
      <p className="mt-1.5 text-sm text-muted-foreground">or {other}</p>
    </div>
  )
}
