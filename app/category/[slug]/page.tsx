import ProductGrid from '@/components/ProductGrid';
import { getCategories, getCategoryNameFromSlug, getProductsByCategory } from '@/lib/products';

export function generateStaticParams() {
  return getCategories().map((category) => ({ slug: category.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const name = getCategoryNameFromSlug(params.slug);
  return {
    title: `${name} | Cozy Couple Aesthetics`,
    description: `Shop ${name.toLowerCase()} for cozy romantic bedroom decor and Pinterest-style room inspiration.`
  };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const products = getProductsByCategory(params.slug);
  const name = getCategoryNameFromSlug(params.slug);

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <section className="mb-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-mocha">Curated category</p>
        <h1 className="mt-3 font-display text-5xl text-espresso md:text-6xl">{name}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-mocha">Romantic, warm, soft-glow products picked for cozy bedroom setups and Pinterest-style room makeovers.</p>
      </section>
      <ProductGrid products={products} />
    </main>
  );
}
