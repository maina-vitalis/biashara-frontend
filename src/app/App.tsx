import { HeroSection } from '@/features/hero'
import { SiteHeader } from '@/features/navigation'

function App() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        {/* Pricing: tasks 5–6 */}
      </main>
    </>
  )
}

export default App
