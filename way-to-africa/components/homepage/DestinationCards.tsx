import Image from "next/image";
import Container from "@/components/ui/Container";

const destinations = [
  {
    name: "Chobe National Park",
    location: "Botswana",
    price: "$200",
    image: "/images/general/destination-chobe.webp",
  },
  {
    name: "Victoria Falls",
    location: "Zimbabwe",
    price: "$250",
    image: "/images/general/destinations-victoria-falls.webp",
  },
  {
    name: "Okavango Delta",
    location: "Botswana",
    price: "$400",
    image: "/images/general/destination-okavango.png",
  },
];

export default function DestinationCards() {
  return (
    <section
      id="destinations"
      aria-label="Destinations"
      className="relative z-10 bg-background py-16"
    >
      <Container>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-3">
          {destinations.map((destination) => (
            <div
              key={destination.name}
              className="relative flex h-64 items-center justify-start overflow-hidden rounded-sm bg-gray-300 p-6 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.5)]"
            >
              <Image
                src={destination.image}
                alt={destination.name}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/25" aria-hidden="true" />

              <div className="relative z-10 text-left text-white">
                <p className="font-sans text-sm font-semibold">
                  {destination.name}
                </p>
                <h2 className="mt-1 font-heading text-2xl font-bold">
                  {destination.location}
                </h2>
                <a
                  href="#plan-your-trip"
                  className="mt-4 inline-flex rounded-xs bg-primary px-4 py-2 font-heading text-xs font-semibold tracking-wide text-secondary transition-colors hover:bg-tertiary hover:text-white"
                >
                  From {destination.price}
                </a>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
