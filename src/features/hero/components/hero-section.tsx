import { Container } from '@/components/shared'
import { HeroCopy } from './hero-copy'
import { HeroIllustration } from './hero-illustration'

const TITLE_ID = 'hero-title'

export function HeroSection() {
  return (
    <section id="home" aria-labelledby={TITLE_ID} className="overflow-x-clip">
      <Container className="grid items-center gap-10 pt-12 pb-14 md:gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12 lg:pt-24 lg:pb-20">
        <HeroCopy titleId={TITLE_ID} />
        <HeroIllustration />
      </Container>
    </section>
  )
}
