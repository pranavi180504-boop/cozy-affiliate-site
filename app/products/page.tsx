import ProductGrid from '@/components/ProductGrid';
import { getProducts } from '@/lib/products';

export const metadata = {
  title: 'All Cozy Decor Finds | Cozy Couple Aesthetics',
  description: 'Browse all cozy romantic bedroom decor finds, lamps, fairy lights, lanterns, and warm lighting products.'
};

export default function ProductsPage() {
  const products = getProducts();
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <section className="mb-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-mocha">Shop the collection</p>
        <h1 className="mt-3 font-display text-5xl text-espresso md:text-6xl">All cozy finds</h1>
        <p className="mx-auto mt-5 max-w-2xl text-mocha">Search and shop romantic bedroom decor products curated for warm, soft, Pinterest-style spaces.</p>
      </section>
      <ProductGrid products={products} />
    </main>
  );
}
