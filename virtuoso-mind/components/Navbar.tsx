"use client";

import { scrollToSection } from "@/lib/scrollToSection";

const links = [
  { label: "Services", id: "services" },
  { label: "Pricing", id: "pricing" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-gray-800 bg-[#0B0F1A]/70 px-6 py-4 backdrop-blur-md">
      <h1 className="text-xl font-bold">Virtuoso Mind</h1>
      <div className="flex gap-6 text-gray-300">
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
    </nav>
  );
}