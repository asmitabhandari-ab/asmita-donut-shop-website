'use client'

import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Check, Heart, Menu, ShoppingBag, Star, X } from 'lucide-react'

type Product = { id: number; name: string; category: string; price: number; image: string; description: string }
type CartItem = Product & { quantity: number }
type Payment = 'eSewa' | 'Khalti' | 'IME Pay' | 'Global IME Bank' | 'Cash on delivery' | 'Card'

const products: Product[] = [
  { id: 1, name: 'Strawberry Glaze', category: 'Classics', price: 4.5, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=85', description: 'Fresh strawberry glaze, vanilla bean drizzle, rainbow crunch.' },
  { id: 2, name: 'Pistachio Cloud', category: 'Signature', price: 5.5, image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=85', description: 'Toasted pistachio cream, flaky salt, soft vanilla crumb.' },
  { id: 3, name: 'Dark Cocoa Sea Salt', category: 'Signature', price: 5, image: 'https://images.unsplash.com/photo-1558839653-17f53527c41b?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', description: 'Deep cocoa glaze, chocolate cake, a little sea salt.' },
  { id: 4, name: 'Cinnamon Sugar', category: 'Classics', price: 4, image: 'https://images.unsplash.com/photo-1556913396-7a3c459ef68e?auto=format&fit=crop&w=900&q=85', description: 'Warm cinnamon, raw sugar, and a cloud-soft brioche ring.' },
  { id: 5, name: 'Lemon Meringue', category: 'Seasonal', price: 5.5, image: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=900&q=85', description: 'Bright lemon curd, torched meringue, candied citrus.' },
  { id: 6, name: 'Maple Pecan', category: 'Signature', price: 5, image: 'https://images.unsplash.com/photo-1626094309830-abbb0c99da4a?auto=format&fit=crop&w=900&q=85', description: 'Maple glaze, toasted pecans, brown butter finish.' },
  { id: 7, name: 'Vanilla Sprinkle', category: 'Classics', price: 4, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=850&q=80', description: 'Silky vanilla icing and a joyful confetti finish.' },
  { id: 8, name: 'Raspberry Rose', category: 'Signature', price: 5.75, image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=850&q=80', description: 'Tart raspberry jam, rose glaze, freeze-dried berries.' },
  { id: 9, name: 'Mango Chili', category: 'Seasonal', price: 5.25, image: 'https://plus.unsplash.com/premium_photo-1695055513729-95bb87763450?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', description: 'Mango glaze with a bright, cheeky chili sparkle.' },
  { id: 10, name: 'Coconut Cream', category: 'Vegan', price: 5.25, image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=850&q=80', description: 'Plant-based brioche, coconut cream, toasted flakes.' },
  { id: 11, name: 'Boston Cream', category: 'Filled', price: 5.5, image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=850&q=80', description: 'Vanilla custard inside, glossy chocolate cap on top.' },
  { id: 12, name: 'Salted Caramel', category: 'Filled', price: 5.5, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=850&q=80', description: 'Soft caramel center, brown sugar glaze, sea salt.' },
]
const categories = ['All donuts', 'Classics', 'Signature', 'Seasonal', 'Vegan', 'Filled']
const payments: Payment[] = ['eSewa', 'Khalti', 'IME Pay', 'Global IME Bank', 'Cash on delivery', 'Card']

export default function ShopClient() {
  const [activeCategory, setActiveCategory] = useState('All donuts')
  const [cart, setCart] = useState<CartItem[]>([])
  const [favorites, setFavorites] = useState<number[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [favoritesOpen, setFavoritesOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [ordered, setOrdered] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [payment, setPayment] = useState<Payment>('eSewa')
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery')
  const [form, setForm] = useState({ name: '', phone: '', address: '' })

  useEffect(() => {
    try {
      const stored = localStorage.getItem('doughjoy-favorites')
      if (stored) setFavorites(JSON.parse(stored))
    } catch {
      // ignore invalid storage state
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('doughjoy-favorites', JSON.stringify(favorites))
  }, [favorites])

  const filteredProducts = useMemo(
    () => (activeCategory === 'All donuts' ? products : products.filter((product) => product.category === activeCategory)),
    [activeCategory],
  )

  const favoriteProducts = useMemo(() => products.filter((product) => favorites.includes(product.id)), [favorites])
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart])
  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart])
  const delivery = fulfillment === 'delivery' && subtotal > 0 && subtotal < 35 ? 3.5 : 0
  const total = subtotal + delivery

  function addToCart(product: Product) {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id)
      return found
        ? current.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
        : [...current, { ...product, quantity: 1 }]
    })
    setCartOpen(true)
  }

  function updateQuantity(id: number, change: number) {
    setCart((current) =>
      current.flatMap((item) =>
        item.id === id
          ? item.quantity + change > 0
            ? [{ ...item, quantity: item.quantity + change }]
            : []
          : [item],
      ),
    )
  }

  function toggleFavorite(id: number) {
    setFavorites((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))
  }

  function startCheckout() {
    setCartOpen(false)
    setCheckoutOpen(true)
  }

  function placeOrder() {
    if (!form.name || !form.phone || (fulfillment === 'delivery' && !form.address)) return
    setProcessing(true)
    window.setTimeout(() => {
      setProcessing(false)
      setCheckoutOpen(false)
      setOrdered(true)
      setCart([])
    }, 1200)
  }

  return (
    <section id="shop" className="scroll-mt-5 bg-secondary px-5 py-16 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto flex max-w-7xl items-center justify-between py-5 lg:px-0">
          <link rel="icon" type="image/svg+xml" href="https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=85" />
          <a href="#top" className="inline-flex items-center gap-3 text-primary" aria-label="Dough Joy home">
            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-border bg-muted">
              <Image
                src="https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1400&q=90"
                alt="Dough Joy donuts"
                fill
                className="object-cover"
                sizes="40px"
                priority
              />
            </div>
            <span className="font-serif text-2xl font-black tracking-tight">DOUGH<span className="text-accent">•</span>JOY</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#shop" className="hover:text-accent">Shop</a>
            <a href="#story" className="hover:text-accent">Our story</a>
            <a href="#visit" className="hover:text-accent">Visit us</a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFavoritesOpen(true)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border hover:bg-muted"
              aria-label={`Open favorites with ${favorites.length} items`}
            >
              <Heart size={18} fill={favorites.length ? 'currentColor' : 'none'} />
              {favorites.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-mono text-accent-foreground">
                  {favorites.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border hover:bg-muted"
              aria-label={`Open cart with ${cartCount} items`}
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-mono text-accent-foreground">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border md:hidden"
              aria-label="Toggle navigation menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </header>

        {menuOpen && (
          <nav className="flex flex-col gap-4 border-y border-border px-5 py-5 text-sm md:hidden">
            <a href="#shop" onClick={() => setMenuOpen(false)}>
              Shop
            </a>
            <a href="#story" onClick={() => setMenuOpen(false)}>
              Our story
            </a>
            <a href="#visit" onClick={() => setMenuOpen(false)}>
              Visit us
            </a>
            <button className="text-left" onClick={() => { setMenuOpen(false); setFavoritesOpen(true) }}>
              Favorites ({favorites.length})
            </button>
          </nav>
        )}

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">The good stuff</p>
            <h2 className="mt-3 font-serif text-5xl font-black tracking-[-0.04em] text-primary">Pick your joy.</h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-muted-foreground">Every donut starts with our signature 24-hour brioche dough. Then we get a little carried away.</p>
        </div>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors ${
                activeCategory === category ? 'bg-primary text-primary-foreground' : 'border border-border text-muted-foreground hover:bg-background'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article key={product.id} className="group overflow-hidden rounded-2xl bg-background">
              <div className="relative aspect-[1.08] overflow-hidden bg-muted">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-primary hover:bg-accent hover:text-accent-foreground"
                  aria-label={`${favorites.includes(product.id) ? 'Remove' : 'Add'} ${product.name} ${favorites.includes(product.id) ? 'from' : 'to'} favorites`}
                >
                  <Heart size={16} fill={favorites.includes(product.id) ? 'currentColor' : 'none'} />
                </button>
                <span className="absolute bottom-3 left-3 rounded-full bg-background/90 px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-primary">
                  {product.category}
                </span>
              </div>
              <div className="flex flex-col gap-4 p-5">
                <div>
                  <p className="font-serif text-lg font-bold text-primary">{product.name}</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{product.description}</p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-xs uppercase tracking-[0.24em] text-muted-foreground">${product.price.toFixed(2)}</p>
                  <button
                    onClick={() => addToCart(product)}
                    className="rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
                  >
                    Add to bag
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {(cartOpen || favoritesOpen) && (
        <div className="fixed inset-0 z-50">
          <button
            className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
            onClick={() => { setCartOpen(false); setFavoritesOpen(false) }}
            aria-label="Close panel overlay"
          />
          <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-background p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  {favoritesOpen ? 'Saved for later' : 'Your order'}
                </p>
                <h2 className="mt-1 font-serif text-3xl font-black text-primary">
                  {favoritesOpen ? 'Your favorites' : 'The joy bag'}
                </h2>
              </div>
              <button
                onClick={() => { setCartOpen(false); setFavoritesOpen(false) }}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border"
                aria-label="Close panel"
              >
                <X size={17} />
              </button>
            </div>

            {favoritesOpen ? (
              <div className="flex flex-1 flex-col gap-4 overflow-y-auto py-6">
                {favoriteProducts.length === 0 ? (
                  <div className="flex flex-1 flex-col items-center justify-center text-center">
                    <Heart size={38} strokeWidth={1} className="text-muted-foreground" />
                    <p className="mt-4 font-serif text-2xl font-bold text-primary">Nothing saved yet.</p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">Tap the heart on any donut to keep it close.</p>
                    <button
                      onClick={() => { setFavoritesOpen(false); document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' }) }}
                      className="mt-6 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
                    >
                      Find favorites
                    </button>
                  </div>
                ) : (
                  favoriteProducts.map((item) => (
                    <div key={item.id} className="flex gap-3 rounded-xl border border-border p-3">
                      <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-muted">
                        <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-serif font-bold text-primary">{item.name}</h3>
                        <p className="mt-1 font-mono text-xs text-muted-foreground">${item.price.toFixed(2)}</p>
                        <button
                          onClick={() => toggleFavorite(item.id)}
                          className="mt-3 text-sm text-accent underline decoration-accent/60"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : (
              <div className="flex flex-1 flex-col gap-5 overflow-y-auto py-6">
                {cart.length === 0 ? (
                  <div className="flex flex-1 flex-col items-center justify-center text-center">
                    <ShoppingBag size={38} className="text-muted-foreground" />
                    <p className="mt-4 font-serif text-2xl font-bold text-primary">Your bag is empty.</p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">Add a donut to start your order.</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex gap-3 rounded-xl border border-border p-3">
                      <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-muted">
                        <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-serif font-bold text-primary">{item.name}</h3>
                        <p className="mt-1 font-mono text-xs text-muted-foreground">${item.price.toFixed(2)}</p>
                        <div className="mt-4 flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-sm"
                            aria-label={`Remove one ${item.name}`}
                          >
                            -
                          </button>
                          <span className="min-w-[1.75rem] text-center text-sm font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-sm"
                            aria-label={`Add one ${item.name}`}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {!favoritesOpen && cart.length > 0 && (
              <div className="space-y-4 border-t border-border pt-5">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>Delivery</span>
                  <span>${delivery.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-base font-semibold text-primary">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <button
                  onClick={startCheckout}
                  className="w-full rounded-full bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground"
                >
                  Checkout
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {checkoutOpen && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-primary/50 p-4 backdrop-blur-sm sm:p-8">
          <div className="mx-auto w-full max-w-2xl rounded-3xl bg-background p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-accent">Demo checkout</p>
                <h2 className="mt-1 font-serif text-4xl font-black text-primary">Make it yours.</h2>
                <p className="mt-2 text-sm text-muted-foreground">No real payment will be processed.</p>
              </div>
              <button
                onClick={() => setCheckoutOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border"
                aria-label="Close checkout"
              >
                <X size={17} />
              </button>
            </div>
            <div className="mt-7 grid gap-7 md:grid-cols-[1.2fr_0.8fr]">
              <div className="flex flex-col gap-5">
                <div>
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-accent">Fulfillment</p>
                  <div className="grid grid-cols-2 gap-2">
                    {(['delivery', 'pickup'] as const).map((option) => (
                      <button
                        key={option}
                        onClick={() => setFulfillment(option)}
                        className={`rounded-xl border px-3 py-3 text-left text-sm capitalize ${
                          fulfillment === option ? 'border-accent bg-accent/10 text-primary' : 'border-border'
                        }`}
                      >
                        {option}
                        <span className="mt-1 block text-xs text-muted-foreground">
                          {option === 'delivery' ? 'To your door' : 'Eastside shop'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid gap-3">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-accent">Your details</p>
                  <input
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    placeholder="Full name"
                    className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                  <input
                    value={form.phone}
                    onChange={(event) => setForm({ ...form, phone: event.target.value })}
                    placeholder="Phone number"
                    className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                  {fulfillment === 'delivery' && (
                    <input
                      value={form.address}
                      onChange={(event) => setForm({ ...form, address: event.target.value })}
                      placeholder="Delivery address"
                      className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                    />
                  )}
                </div>
              </div>
              <div className="rounded-3xl border border-border bg-muted p-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-accent">Payment</p>
                <div className="mt-3 grid gap-2">
                  {payments.map((option) => (
                    <button
                      key={option}
                      onClick={() => setPayment(option)}
                      className={`rounded-2xl border px-4 py-3 text-left text-sm ${
                        payment === option ? 'border-accent bg-accent/10 text-primary' : 'border-border'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                <div className="mt-6 rounded-3xl bg-background p-4 text-sm text-muted-foreground">
                  <div className="flex items-center justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span>Delivery</span>
                    <span>${delivery.toFixed(2)}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-base font-semibold text-primary">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
                <button
                  onClick={placeOrder}
                  disabled={processing}
                  className="mt-6 w-full rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60"
                >
                  {processing ? 'Processing…' : 'Place order'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {ordered && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-primary/50 p-5 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-background p-8 text-center shadow-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <Check size={26} />
            </div>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-widest text-accent">Demo payment successful</p>
            <h2 className="mt-2 font-serif text-4xl font-black text-primary">You&apos;re in!</h2>
            <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
              Your {payment} checkout was simulated successfully. Your donuts will be waiting.
            </p>
            <button
              onClick={() => setOrdered(false)}
              className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
            >
              Back to the bakery
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
