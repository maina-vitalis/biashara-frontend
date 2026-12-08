import { CheckItem } from '@/components/shared'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { BillingCycle, Plan } from '../types'
import { PriceDisplay } from './price-display'

type PricingCardProps = {
  plan: Plan
  cycle: BillingCycle
  className?: string
}

export function PricingCard({ plan, cycle, className }: PricingCardProps) {
  const titleId = `plan-${plan.id}-title`

  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        'relative flex h-full flex-col rounded-card border bg-card p-7.5',
        plan.featured && 'border-2 border-primary shadow-card',
        className,
      )}
    >
      <h3 id={titleId} className="text-[21px] font-bold">
        {plan.name}
      </h3>
      {plan.featured && (
        <Badge variant="highlight" className="absolute -top-3 left-7 h-6 px-3 text-[13px]">
          Most popular
        </Badge>
      )}
      <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>

      <div className="mt-6">
        <PriceDisplay plan={plan} cycle={cycle} />
      </div>

      <ul className="mt-6 mb-8 flex flex-col gap-3 text-[15px]" aria-label={`${plan.name} includes`}>
        {plan.features.map((feature) => (
          <CheckItem key={feature}>{feature}</CheckItem>
        ))}
      </ul>

      <Button
        asChild
        size="xl"
        variant={plan.featured ? 'default' : 'outline'}
        className="mt-auto w-full"
      >
        <a href={plan.cta.href}>{plan.cta.label}</a>
      </Button>
    </article>
  )
}
