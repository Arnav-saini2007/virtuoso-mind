"use client";

import { scrollToSection } from "@/lib/scrollToSection";

const links = [
  { label: "Services", id: "services" },
  { label: "Pricing", id: "pricing" },
  { label: "Contact", id: "contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 pb-6 pt-10 text-center text-sm text-gray-400">
      <p className="mb-4 font-semibold text-white">Virtuoso Mind</p>

      <div className="mb-4 flex justify-center gap-6">
        {links.map((link) => (
          <button
            key={link.id}
            type="button"
            onClick={() => scrollToSection(link.id)}
            className="cursor-pointer hover:text-white"
          >
            {link.label}
          </button>
        ))}
      </div>

      <p>© 2026 Virtuoso Mind. All rights reserved.</p>
    </footer>
  );
}