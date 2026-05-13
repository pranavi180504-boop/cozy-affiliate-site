import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="font-display text-5xl text-espresso">This cozy corner does not exist.</h1>
      <p className="mt-4 text-mocha">The page you opened may have moved.</p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-espresso px-7 py-4 text-sm font-semibold text-cream">Go home</Link>
    </main>
  );
}
