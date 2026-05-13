export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/60 bg-linen/60">
      <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-mocha md:px-8">
        <p className="font-semibold text-espresso">Amazon Affiliate Disclosure</p>
        <p className="mt-2 max-w-3xl leading-6">
          As an Amazon Associate, this website may earn from qualifying purchases. Product links may be affiliate links, which means we may receive a small commission at no extra cost to you.
        </p>
        <p className="mt-6">© {new Date().getFullYear()} Cozy Couple Aesthetics. Cozy decor finds for romantic spaces.</p>
      </div>
    </footer>
  );
}
