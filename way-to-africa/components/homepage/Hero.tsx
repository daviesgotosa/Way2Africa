
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative z-0 flex min-h-[85svh] flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      <Image
        src="/images/general/hero-home.jpg"
        alt="African landscape"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/35" aria-hidden="true" />

      <div className="relative z-10 -translate-y-2">
        <h1 className="font-heading text-4xl font-bold text-white sm:text-4xl lg:text-5xl">
          Discover new <em className="font-display font-bold">places!</em>
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-lg">
          Explore the beauty of Africa with unforgettable safaris,
          exciting adventures and tailor-made journeys.
        </p>

        <a
          href="/contact"
          className="mt-8 inline-flex items-center border border-primary justify-center rounded-xs bg-transparent px-8 py-3 font-semibold text-white transition-colors hover:bg-tertiary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Plan Your Trip
        </a>
      </div>
    </section>
  );
}
