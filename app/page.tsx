import { ArrowRight, Sparkles, Star } from 'lucide-react'
import ShopClient from '@/components/shop/ShopClient'

export default function Page() {
  return (
    <main id="top" className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <div className="bg-primary px-4 py-2 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-primary-foreground">
        Free local delivery on orders over $35 · baked fresh every morning
      </div>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 lg:pb-24 lg:pt-12">
        <div className="max-w-xl">
          <p className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            <Sparkles size={14} /> Made for your happy place
          </p>
          <h1 className="font-serif text-6xl font-black leading-[0.9] tracking-[-0.05em] text-primary sm:text-7xl lg:text-[100px]">
            Life is <span className="text-accent">short.</span><br />Eat the donut.
          </h1>
          <p className="mt-7 max-w-md text-base leading-7 text-muted-foreground">
            Small-batch brioche donuts, big flavors, and absolutely no boring bites. We make the kind of joy you can hold in one hand.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#shop" className="inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">
              Shop the drop <ArrowRight size={16} />
            </a>
            <a href="#story" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold hover:bg-muted">
              Our story
            </a>
          </div>
          <div className="mt-10 flex items-center gap-5 border-t border-border pt-5">
            <div className="flex -space-x-2">
              <img className="h-8 w-8 rounded-full border-2 border-background object-cover" src="https://i.pravatar.cc/80?img=32" alt="Happy customer" />
              <img className="h-8 w-8 rounded-full border-2 border-background object-cover" src="https://i.pravatar.cc/80?img=47" alt="Happy customer" />
              <img className="h-8 w-8 rounded-full border-2 border-background object-cover" src="https://i.pravatar.cc/80?img=12" alt="Happy customer" />
            </div>
            <div>
              <div className="flex items-center gap-1 text-accent">
                <Star size={12} fill="currentColor" />
                <Star size={12} fill="currentColor" />
                <Star size={12} fill="currentColor" />
                <Star size={12} fill="currentColor" />
                <Star size={12} fill="currentColor" />
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Loved by local donut fans every morning.
              </p>
            </div>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-muted p-4 sm:p-6 lg:p-8">
          <img
            src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=85"
            alt="Fresh donuts being prepared"
            className="h-full w-full rounded-[2rem] object-cover"
          />
        </div>
      </section>

      <ShopClient />

      <section id="story" className="mx-auto grid max-w-7xl scroll-mt-5 items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-24">
        <div className="order-2 lg:order-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">A little background</p>
          <h2 className="mt-3 max-w-lg font-serif text-5xl font-black leading-[0.95] tracking-[-0.04em] text-primary">
            Good dough.<br /><span className="text-accent">Good mood.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground">
            Dough Joy started with a tiny kitchen, a very late-night craving, and a belief that the best moments are usually a little messy. Today, we still make every batch by hand and glaze every ring with intention.
          </p>
          <a href="#visit" className="mt-7 inline-flex items-center gap-2 font-semibold text-primary underline decoration-accent decoration-2 underline-offset-4">
            Come say hi <ArrowRight size={15} />
          </a>
        </div>
        <div className="order-1 grid grid-cols-2 gap-4 lg:order-2">
          <img className="mt-8 aspect-[0.8] rounded-2xl object-cover" src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=700&q=85" alt="Fresh donuts being prepared" />
          <img className="aspect-[0.8] rounded-2xl object-cover" src="https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=700&q=85" alt="Baker preparing pastries" />
        </div>
      </section>

      <section id="visit" className="scroll-mt-5 bg-primary px-5 py-16 text-primary-foreground lg:px-10 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">The neighborhood lineup</p>
            <h2 className="mt-3 max-w-xl font-serif text-5xl font-black leading-[0.95] tracking-[-0.04em]">
              Find your<br /><span className="text-accent">happy place.</span>
            </h2>
          </div>
          <div className="grid gap-5 text-sm text-primary-foreground/70 sm:grid-cols-2">
            <div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-accent">Eastside</p>
              <p>242 Juniper Street<br />Mon–Sun · 7am–2pm</p>
            </div>
            <div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-accent">Market Hall</p>
              <p>18 Main Street<br />Mon–Fri · 8am–4pm</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <p className="font-serif text-lg font-bold text-primary">DOUGH<span className="text-accent">•</span>JOY</p>
        <p>© 2026 Dough Joy Bakery. Made with butter by Asmita Bhandari ❤️</p>
        <div className="flex gap-5">
          <a href="#top" className="hover:text-primary">Instagram</a>
          <a href="#top" className="hover:text-primary">Contact</a>
        </div>
      </footer>
    </main>
  )
}
