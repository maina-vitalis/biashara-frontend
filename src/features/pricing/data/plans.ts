import type { BillingCycle, Plan } from '../types'

export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'For small shops and freelancers getting online.',
    pricing: 'fixed',
    price: { 'one-off': 25_000, monthly: 2_500 },
    features: ['One-page website', 'Mobile-friendly design', 'WhatsApp chat button', '1 month of support'],
    cta: { label: 'Choose Starter', href: '#contact' },
  },
  {
    id: 'business',
    name: 'Business',
    description: 'For growing businesses that sell online.',
    pricing: 'fixed',
    price: { 'one-off': 60_000, monthly: 6_000 },
    features: [
      'Up to 8 pages',
      'Edit content yourself (CMS)',
      'M-PESA payments',
      'Basic SEO setup',
      '3 months of support',
    ],
    cta: { label: 'Choose Business', href: '#contact' },
    featured: true,
  },
  {
    id: 'custom',
    name: 'Custom',
    description: 'For web apps, systems and integrations.',
    pricing: 'quote',
    quote: { headline: "Let's talk", note: 'Quoted after a free consultation' },
    features: [
      'Web or mobile app',
      'Integrations (M-PESA, ERP, APIs)',
      'Dedicated project lead',
      'Ongoing support plans',
    ],
    cta: { label: 'Book a call', href: '#contact' },
  },
]

export const billingOptions: { value: BillingCycle; label: string }[] = [
  { value: 'one-off', label: 'One-off' },
  { value: 'monthly', label: 'Monthly' },
]
