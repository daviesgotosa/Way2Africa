import Image from "next/image";
import Container from "@/components/ui/Container";

const navLinks = [
  "Home",
  "Destinations",
  "Tours",
  "Experiences",
  "About Us",
  "Contact",
];

export default function Navbar() {
  return (
    <header>
      <Container className="flex flex-wrap items-center gap-6 py-5">
        <a href="#" aria-label="Way2Africa home" className="shrink-0">
          <Image
            src="/images/branding/way2africa.webp"
            alt="Way2Africa"
            width={160}
            height={40}
            priority
            className="h-24 w-auto object-contain"
          />
        </a>

        <nav aria-label="Main navigation" className="sm:ml-6 lg:ml-10">
          <ul className="flex flex-wrap items-center justify-start gap-x-5 gap-y-3 sm:gap-x-7 lg:gap-x-8">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase().replaceAll(" ", "-")}`}
                className="font-heading text-xs font-semibold tracking-wide text-secondary transition-colors hover:text-tertiary"
              >
                {link}
              </a>
            </li>
          ))}
          </ul>
        </nav>

        <a
          href="#"
          className="ml-auto shrink-0 rounded-xs bg-primary px-5 py-3 font-heading text-xs font-semibold tracking-wide text-secondary transition-colors hover:bg-tertiary hover:text-white"
        >
          Plan Your Trip
        </a>
      </Container>
    </header>
  );
}
