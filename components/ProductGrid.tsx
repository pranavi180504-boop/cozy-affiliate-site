'use client';

import { useMemo, useState } from 'react';
import ProductCard from './ProductCard';
import type { Product } from '@/lib/products';

export default function ProductGrid({ products }: { products: Product[] }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return products;
    return products.filter((product) =>
      [product.name, product.description, product.category, product.country]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [products, query]);

  return (
    <section>
      <div className="mx-auto mb-8 max-w-2xl">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search cozy lamps, fairy lights, lanterns..."
          className="w-full rounded-full border border-white/70 bg-white/70 px-6 py-4 text-sm text-espresso shadow-soft outline-none placeholder:text-mocha/60 focus:ring-2 focus:ring-blush"
        />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((product, index) => (
          <ProductCard key={`${product.slug}-${index}`} product={product} index={index} />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="mt-10 text-center text-mocha">No cozy finds matched your search.</p>
      )}
    </section>
  );
}
