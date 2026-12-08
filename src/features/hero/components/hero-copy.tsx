import { ArrowRight } from 'lucide-react'
import { CheckItem } from '@/components/shared'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { heroContent } from '../data/hero-content'

const { tagline, description, primaryCta, secondaryCta, benefits } = heroContent

export function HeroCopy({ titleId }: { titleId: string }) {
  return (
    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
      <Badge variant="highlight-soft" size="lg">
        <span aria-hidden="true" className="size-2 rounded-full bg-highlight" />
        {tagline}
      </Badge>

      <h1
        id={titleId}
        className="mt-5 text-[2.25rem] leading-[1.08] md:text-5xl md:leading-[1.08] lg:mt-6 xl:text-[3.5rem]"
      >
        Take your business <span className="text-primary">online</span>, the smart way.
      </h1>

      <p className="mt-4 max-w-[34rem] text-base text-muted-foreground md:mt-5 md:text-lg lg:mt-6 lg:max-w-[33rem]">
        {description}
      </p>

      <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4 lg:mt-9">
        <Button asChild size="xl">
          <a href={primaryCta.href}>
            {primaryCta.label}
            <ArrowRight data-icon="inline-end" aria-hidden="true" />
          </a>
        </Button>
        <Button asChild size="xl" variant="outline">
          <a href={secondaryCta.href}>{secondaryCta.label}</a>
        </Button>
      </div>

      <ul className="mt-6 flex flex-col items-center gap-2.5 text-[15px] font-medium sm:flex-row sm:gap-6 md:text-base lg:mt-7 lg:text-[15px]">
        {benefits.map((benefit) => (
          <CheckItem key={benefit}>{benefit}</CheckItem>
        ))}
      </ul>
    </div>
  )
}
