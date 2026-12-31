"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export type NavItem = {
  href: string;
  label: string;
};

type MobileNavbarProps = {
  items: NavItem[];
  action?: NavItem;
};

export function MobileNavbar({ items, action }: MobileNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((open) => !open)}
        className="flex h-12 items-center justify-center gap-2 px-3 font-heading text-base font-semibold text-secondary"
      >
        <span>{isOpen ? "Close" : "Menu"}</span>
        {isOpen ? (
          <X aria-hidden="true" size={30} strokeWidth={1.5} />
        ) : (
          <Menu aria-hidden="true" size={30} strokeWidth={1.5} />
        )}
      </button>

      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full z-50 max-h-[calc(100svh-6rem)] overflow-y-auto border-t border-secondary/10 bg-background px-6 py-6 shadow-xl sm:px-8 lg:px-8"
        >
          <ul className="mx-auto flex max-w-6xl flex-col">
            {items.map((item) => (
              <li key={item.href} className="border-b border-secondary/10 last:border-0">
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-4 font-heading text-sm font-semibold text-secondary transition-colors hover:text-tertiary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {action && (
              <li className="pt-6">
                <Link
                  href={action.href}
                  onClick={() => setIsOpen(false)}
                  className="inline-flex rounded-xs bg-primary px-6 py-4 font-heading text-sm font-semibold tracking-wide text-secondary transition-colors hover:bg-tertiary hover:text-white"
                >
                  {action.label}
                </Link>
              </li>
            )}
          </ul>
        </nav>
      )}
    </div>
  );
}
