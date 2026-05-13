import Image from 'next/image';

type Props = {
  src?: string;
  alt: string;
  index?: number;
};

export default function ProductImage({ src, alt, index = 0 }: Props) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        width={700}
        height={900}
        className="h-72 w-full rounded-[1.6rem] object-cover"
      />
    );
  }

  const labels = ['Warm Glow', 'Soft Light', 'Cozy Find', 'Bedroom Mood'];
  return (
    <div className="relative flex h-72 w-full overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-candle via-linen to-blush/40">
      <div className="absolute left-6 top-6 h-28 w-28 rounded-full bg-white/40 blur-2xl" />
      <div className="absolute bottom-8 right-8 h-36 w-36 rounded-full bg-amber-200/40 blur-3xl" />
      <div className="m-auto text-center">
        <div className="mx-auto mb-4 h-20 w-20 rounded-full border border-white/70 bg-white/45 shadow-soft" />
        <p className="font-display text-3xl italic text-espresso">{labels[index % labels.length]}</p>
        <p className="mt-2 text-xs uppercase tracking-[0.28em] text-mocha">image placeholder</p>
      </div>
    </div>
  );
}
