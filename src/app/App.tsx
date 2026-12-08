import { Button } from '@/components/ui/button'

// Temporary theme check: replaced by the real sections in tasks 3–6.
function App() {
  return (
    <main className="mx-auto flex min-h-svh max-w-3xl flex-col justify-center gap-6 p-6">
      <span className="w-fit rounded-full bg-highlight-soft px-3 py-1 text-sm font-medium text-highlight-strong">
        Smart Tech For Business
      </span>
      <h1 className="text-5xl">
        Take your business <span className="text-primary">online</span>, the smart way.
      </h1>
      <p className="text-muted-foreground">Muted body text on white.</p>
      <div className="flex gap-3">
        <Button>Primary</Button>
        <Button variant="outline">Outline</Button>
      </div>
      <div className="rounded-card border bg-card p-6 shadow-card">
        Card · 18px radius
        <span className="ml-2 rounded-full bg-highlight px-2 py-0.5 text-xs font-semibold text-highlight-foreground">
          Most popular
        </span>
      </div>
      <div className="rounded-card bg-secondary p-6">Lavender section background</div>
    </main>
  )
}

export default App
