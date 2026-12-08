import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { billingOptions } from '../data/plans'
import type { BillingCycle } from '../types'

type BillingToggleProps = {
  value: BillingCycle
  onChange: (value: BillingCycle) => void
}

export function BillingToggle({ value, onChange }: BillingToggleProps) {
  return (
    <ToggleGroup
      type="single"
      value={value}
      // Radix sends "" when the active item is clicked again; keep one selected.
      onValueChange={(next) => next && onChange(next as BillingCycle)}
      aria-label="Billing period"
      spacing={1}
      className="rounded-full border bg-background p-1 shadow-xs"
    >
      {billingOptions.map((option) => (
        <ToggleGroupItem
          key={option.value}
          value={option.value}
          className="h-9 rounded-full px-6 text-[15px] text-muted-foreground hover:bg-transparent hover:text-foreground data-[state=on]:bg-foreground data-[state=on]:font-semibold data-[state=on]:text-background"
        >
          {option.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
