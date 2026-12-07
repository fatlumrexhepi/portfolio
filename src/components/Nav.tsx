import { useEffect, useState } from "react";
import { navItems, profile } from "../content/profile";
import { useActiveSection } from "../hooks/useActiveSection";
import { asset } from "../lib/asset";
import { SmartLink } from "./SmartLink";
import "./Nav.css";

const sectionIds = navItems.map((item) => item.id);
const noSections: string[] = [];

interface NavProps {
  /** True on the home page, where section links are in-page anchors. */
  onHome: boolean;
}

export function Nav({ onHome }: NavProps) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(onHome ? sectionIds : noSections);
  const homeHref = asset("");
  const sectionHref = (id: string) => (onHome ? `#${id}` : `${homeHref}#${id}`);

  // Close the mobile menu with Escape, and whenever the layout switches to desktop.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 880px)");
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav${open ? " nav--open" : ""}`}>
      <nav className="nav__inner container" aria-label="Main">
        <a className="nav__brand" href={onHome ? "#top" : homeHref}>
          {profile.name}
        </a>

        <button
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <div className="nav__menu" id="nav-menu">
          <ul className="nav__links">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={sectionHref(item.id)}
                  aria-current={active === item.id ? "true" : undefined}
                  onClick={close}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav__cv" role="group" aria-label="Download CV">
            <span className="nav__cv-label" aria-hidden="true">
              CV
            </span>
            <SmartLink link={profile.links.cvEn} aria-label="Download CV in English" onClick={close}>
              EN
            </SmartLink>
            <SmartLink link={profile.links.cvDe} aria-label="Download CV in German" onClick={close}>
              DE
            </SmartLink>
          </div>
        </div>
      </nav>
    </header>
  );
}
