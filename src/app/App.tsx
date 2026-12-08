import { ArrowRight, Menu } from 'lucide-react'
import { CheckItem, Container, SectionHeading } from '@/components/shared'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

// Temporary primitives check: replaced by the real sections in tasks 3–6.
function App() {
  return (
    <main className="py-12">
      <Container className="flex flex-col gap-8">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="highlight-soft" size="lg">
            <span aria-hidden="true" className="size-2 rounded-full bg-highlight" />
            Smart Tech For Business
          </Badge>
          <Badge variant="highlight">Most popular</Badge>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="xl">
            Start your project <ArrowRight data-icon="inline-end" />
          </Button>
          <Button size="xl" variant="outline">See our work</Button>
          <Button size="lg">Get a quote</Button>
          <Button size="icon-lg" variant="outline" aria-label="Open menu" className="border-border border">
            <Menu />
          </Button>
        </div>
        <ul className="flex flex-wrap gap-6 font-medium">
          <CheckItem>Mobile-friendly</CheckItem>
          <CheckItem>M-PESA ready</CheckItem>
          <CheckItem>Local support</CheckItem>
        </ul>
        <div className="rounded-card bg-secondary py-12">
          <SectionHeading
            eyebrow="Pricing"
            title="Simple pricing for every stage"
            description="Pick a package that fits your business today. You can always grow into the next one."
          />
        </div>
      </Container>
    </main>
  )
}

export default App
