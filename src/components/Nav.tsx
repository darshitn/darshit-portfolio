import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { EASE } from "../lib/motion";
import { navLinks, site } from "../data/site";

type Theme = "light" | "dark";

function ThemeButton({ theme, onClick }: { theme: Theme; onClick: () => void }) {
  const nextTheme = theme === "light" ? "dark" : "light";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Switch to ${nextTheme} theme`}
      className="ml-1 cursor-pointer rounded-full border border-line px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-fog transition-colors hover:border-line-strong hover:text-chalk"
    >
      {nextTheme}
    </button>
  );
}

/** Floating glass pill — the single glass surface on the site (only once scrolled past the hero canvas). */
export default function Nav() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  );
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      nextTheme === "dark" ? "#14191b" : "#f4f1ea",
    );
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // Theme still works when storage is unavailable.
    }
  };

  useEffect(() => {
    if (theme === "dark") {
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#14191b");
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    for (const link of navLinks) {
      const el = document.getElementById(link.href.slice(1));
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const overlay = overlayRef.current;
      if (!overlay) return;
      const focusables = overlay.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    // Screen readers that don't fully honor aria-modal get the real thing
    for (const id of ["main", "footer"]) {
      document.getElementById(id)?.setAttribute("inert", "");
    }
    closeButtonRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      for (const id of ["main", "footer"]) {
        document.getElementById(id)?.removeAttribute("inert");
      }
      menuButtonRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-[80] flex justify-center px-4" inert={open ? true : undefined}>
        <nav
          aria-label="Primary"
          className={`flex items-center gap-1 rounded-full border py-2 pr-2 pl-4 transition-colors duration-500 ${
            scrolled ? "glass" : "border-transparent"
          }`}
        >
          <a href="#top" className="mr-2 flex items-center gap-2" aria-label="Darshit N — back to top">
            <span className="font-display text-lg font-semibold tracking-tight">DN</span>
            <span className="h-1.5 w-1.5 rounded-[2px] bg-iris" aria-hidden="true" />
          </a>

          <ul className="hidden items-center sm:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={active === link.href ? "true" : undefined}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-200 ${
                    active === link.href
                      ? "bg-chalk/[0.07] text-chalk"
                      : "text-dim hover:bg-chalk/[0.05] hover:text-chalk"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <span className="ml-2 hidden items-center gap-2 rounded-full border border-line px-3 py-1.5 md:flex">
            <span
              className="h-1.5 w-1.5 rounded-full bg-iris animate-pulse-dot"
              aria-hidden="true"
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
              sys.online
            </span>
          </span>

          <ThemeButton theme={theme} onClick={toggleTheme} />

          <button
            type="button"
            ref={menuButtonRef}
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="ml-1 cursor-pointer rounded-full border border-line px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-fog transition-colors hover:text-chalk sm:hidden"
          >
            Menu
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[90] flex flex-col bg-void/[0.98]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex items-center justify-between px-6 py-6">
              <span className="font-display text-lg font-semibold">DN</span>
              <button
                type="button"
                ref={closeButtonRef}
                onClick={() => setOpen(false)}
                className="-m-2 cursor-pointer p-2 font-mono text-xs uppercase tracking-[0.2em] text-fog"
              >
                Close ✕
              </button>
            </div>
            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-8">
              {navLinks.map((link, i) => (
                <m.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line py-5 font-display text-4xl font-semibold tracking-tight text-chalk transition-[padding,color] duration-300 hover:pl-3 hover:text-iris-soft"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.5, ease: EASE }}
                >
                  <span className="mr-4 font-mono text-xs text-iris-soft">0{i + 1}</span>
                  {link.label}
                </m.a>
              ))}
            </nav>
            <p className="px-8 pb-10 font-mono text-[11px] uppercase tracking-[0.25em] text-dim">
              {site.status}
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
