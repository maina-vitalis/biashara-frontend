import type { BillingCycle } from '../types'

const kesNumber = new Intl.NumberFormat('en-KE', { maximumFractionDigits: 0 })

/** 25000 → "KES 25,000" (the design uses the ISO code, not "Ksh"). */
export function formatKes(amount: number) {
  return `KES ${kesNumber.format(amount)}`
}

/** The small label after a price: "one-off" or "/month". */
export function cycleSuffix(cycle: BillingCycle) {
  return cycle === 'monthly' ? '/month' : 'one-off'
}
