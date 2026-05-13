import Link from 'next/link';
import { getCategories } from '@/lib/products';

export default function Header() {
  const categories = getCategories();
  return (
    <header className="sticky top-0 z-50 border-b border-white/50 bg-cream/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <Link href="/" className="font-display text-2xl italic tracking-tight text-espresso">
          Cozy Couple Aesthetics
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-mocha md:flex">
          <Link href="/products" className="hover:text-espresso">All Finds</Link>
          {categories.map((category) => (
            <Link key={category.slug} href={`/category/${category.slug}`} className="hover:text-espresso">
              {category.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
