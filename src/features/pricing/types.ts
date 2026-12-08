export type BillingCycle = 'one-off' | 'monthly'

/** Prices in Kenyan shillings, as whole numbers. */
export type PlanPrice = Record<BillingCycle, number>

type PlanBase = {
  id: string
  name: string
  description: string
  features: string[]
  cta: { label: string; href: string }
  /** Highlighted with the "Most popular" badge and a primary button. */
  featured?: boolean
}

/** A plan has either a fixed price or is quoted per project. */
export type Plan = PlanBase &
  (
    | { pricing: 'fixed'; price: PlanPrice }
    | { pricing: 'quote'; quote: { headline: string; note: string } }
  )
