import { getLenis } from "./lenis";

// Leaves room for the sticky navbar.
const NAV_OFFSET = -80;

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(el, { offset: NAV_OFFSET, duration: 1.2 });
  } else {
    // Reduced-motion users (no Lenis) fall back to native scrolling.
    el.scrollIntoView({ behavior: "smooth" });
  }
}