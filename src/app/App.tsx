import { HeroSection } from '@/features/hero'
import { SiteHeader } from '@/features/navigation'
import { PricingSection } from '@/features/pricing'

function App() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <PricingSection />
      </main>
    </>
  )
}

export default App
