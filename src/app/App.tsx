import { HeroSection } from "@/features/hero";
import { SiteHeader } from "@/features/navigation";
import { PricingSection } from "@/features/pricing";

function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:px-4 focus:py-2 focus:top-3 focus:left-3 focus:z-60 focus:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <HeroSection />
        <PricingSection />
      </main>
    </>
  );
}

export default App;
