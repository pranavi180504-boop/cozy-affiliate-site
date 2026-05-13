import ProductImage from './ProductImage';
import type { Product } from '@/lib/products';

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <article className="group rounded-[2rem] border border-white/70 bg-white/55 p-3 shadow-soft backdrop-blur transition hover:-translate-y-1 hover:shadow-cozy">
      <ProductImage src={product.image} alt={product.name} index={index} />
      <div className="p-4">
        <div className="mb-3 flex items-center justify-between gap-3 text-xs uppercase tracking-[0.18em] text-mocha/80">
          <span>{product.category}</span>
          <span>{product.country}</span>
        </div>
        <h3 className="font-display text-2xl leading-tight text-espresso">{product.name}</h3>
        <p className="mt-3 min-h-16 text-sm leading-6 text-mocha">{product.description}</p>
        <a
          href={product.affiliateLink}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-espresso px-5 py-3 text-sm font-semibold text-cream shadow-soft transition hover:bg-mocha"
        >
          {product.buttonText}
        </a>
      </div>
    </article>
  );
}
