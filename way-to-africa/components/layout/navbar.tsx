import Image from "next/image";
import Container from "@/components/ui/Container";
import { MobileNavbar, type NavItem } from "./MobileNavbar";

const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Destinations", href: "#destinations" },
  { label: "Tours", href: "#tours" },
  { label: "Experiences", href: "#experiences" },
  { label: "About Us", href: "#about-us" },
  { label: "Contact", href: "#contact" },
];

const tripAction: NavItem = {
  label: "Plan Your Trip",
  href: "#plan-your-trip",
};

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 bg-transparent">
      <Container className="relative flex flex-wrap items-center gap-6 py-5">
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

        <nav aria-label="Main navigation" className="ml-6 hidden lg:ml-10 md:block">
          <ul className="flex flex-wrap items-center justify-start gap-x-5 gap-y-3 sm:gap-x-7 lg:gap-x-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-heading text-xs font-semibold tracking-wide text-white transition-colors hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={tripAction.href}
          className="ml-auto hidden shrink-0 rounded-xs bg-primary px-5 py-3 font-heading text-xs font-semibold tracking-wide text-secondary transition-colors hover:bg-tertiary hover:text-white md:block"
        >
          {tripAction.label}
        </a>

        <div className="ml-auto md:hidden">
          <MobileNavbar items={navItems} action={tripAction} />
        </div>
      </Container>
    </header>
  );
}
