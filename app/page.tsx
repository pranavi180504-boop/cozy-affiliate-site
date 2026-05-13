import Link from 'next/link';
import ProductGrid from '@/components/ProductGrid';
import { getCategories, getProducts } from '@/lib/products';

export default function HomePage() {
  const products = getProducts();
  const categories = getCategories();
  const featured = products.slice(0, 8);

  return (
    <main>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-12 pt-10 md:grid-cols-[1.1fr_.9fr] md:px-8 md:pt-16">
        <div className="flex flex-col justify-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-mocha">Romantic cozy decor finds</p>
          <h1 className="font-display text-5xl leading-[1.02] text-espresso md:text-7xl">
            Make your bedroom feel warm, dreamy & Pinterest-worthy.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-mocha">
            Curated cozy lighting, lamps, fairy lights, lanterns, and soft romantic room upgrades you can shop directly.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/products" className="rounded-full bg-espresso px-7 py-4 text-center text-sm font-semibold text-cream shadow-cozy hover:bg-mocha">
              Shop Cozy Finds
            </Link>
            <a href="#categories" className="rounded-full border border-mocha/20 bg-white/55 px-7 py-4 text-center text-sm font-semibold text-espresso shadow-soft hover:bg-white">
              Browse Categories
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="mt-10 h-72 rounded-[2rem] bg-gradient-to-br from-blush/50 via-linen to-candle p-5 shadow-cozy md:h-[28rem]">
            <div className="h-full rounded-[1.5rem] border border-white/70 bg-white/35 p-5">
              <p className="font-display text-4xl italic text-espresso">soft glow</p>
            </div>
          </div>
          <div className="h-72 rounded-[2rem] bg-gradient-to-br from-candle via-linen to-mocha/20 p-5 shadow-cozy md:h-[28rem]">
            <div className="flex h-full items-end rounded-[1.5rem] border border-white/70 bg-white/35 p-5">
              <p className="font-display text-4xl italic text-espresso">warm nights</p>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-mocha">Shop by mood</p>
            <h2 className="mt-2 font-display text-4xl text-espresso">Cozy categories</h2>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link key={category.slug} href={`/category/${category.slug}`} className="rounded-[2rem] border border-white/70 bg-white/55 p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-cozy">
              <p className="text-xs uppercase tracking-[0.25em] text-mocha">{category.count} finds</p>
              <h3 className="mt-3 font-display text-3xl text-espresso">{category.name}</h3>
              <p className="mt-3 text-sm leading-6 text-mocha">Warm, romantic, Pinterest-style pieces for your bedroom setup.</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-mocha">Featured finds</p>
          <h2 className="mt-2 font-display text-4xl text-espresso">Bedroom lighting that changes the whole mood</h2>
        </div>
        <ProductGrid products={featured} />
      </section>
    </main>
  );
}
