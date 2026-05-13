import fs from 'fs';
import path from 'path';
import Papa from 'papaparse';

export type Product = {
  category: string;
  country: string;
  name: string;
  description: string;
  affiliateLink: string;
  image: string;
  buttonText: string;
  slug: string;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getProducts(): Product[] {
  const csvPath = path.join(process.cwd(), 'data', 'products.csv');
  const csv = fs.readFileSync(csvPath, 'utf8');
  const parsed = Papa.parse<Record<string, string>>(csv, {
    header: true,
    skipEmptyLines: true
  });

  return parsed.data
    .filter((row) => row['Product Name'] && row['Affiliate Link'])
    .map((row) => ({
      category: row.Category || 'Decor',
      country: row.Country || 'India',
      name: row['Product Name'],
      description: row.Description || 'A cozy aesthetic bedroom find for your space.',
      affiliateLink: row['Affiliate Link'],
      image: row.Image || '',
      buttonText: row['Button Text'] || 'View on Amazon',
      slug: slugify(row['Product Name'])
    }));
}

export function getCategories() {
  const products = getProducts();
  const categories = Array.from(new Set(products.map((p) => p.category)));
  return categories.map((category) => ({
    name: category,
    slug: slugify(category),
    count: products.filter((p) => p.category === category).length
  }));
}

export function getProductsByCategory(slug: string) {
  return getProducts().filter((p) => slugify(p.category) === slug);
}

export function getCategoryNameFromSlug(slug: string) {
  return getCategories().find((c) => c.slug === slug)?.name || 'Cozy Finds';
}
