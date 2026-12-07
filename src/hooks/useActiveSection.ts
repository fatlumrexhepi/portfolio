import { useEffect, useState } from "react";

/**
 * Returns the id of the section currently crossing the upper part of the viewport,
 * or null when none of the given sections is there (e.g. at the top of the page).
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || !("IntersectionObserver" in window)) return;

    const visible = new Set<string>();

    // The last section is often too short to reach the detection band,
    // so it counts as active once the page is scrolled to the bottom.
    const atBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

    const update = () => {
      if (atBottom()) setActive(ids[ids.length - 1]);
      else setActive(ids.find((id) => visible.has(id)) ?? null);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        update();
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [ids]);

  return active;
}
