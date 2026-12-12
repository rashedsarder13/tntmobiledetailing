"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";

import logo from "@/assets/brand/logo-sticker.png";
import { FacebookIcon } from "@/components/ui/Icons";
import { business, navLinks, telHref } from "@/content/business";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#home");
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Solid background once the page scrolls past the top of the hero.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link for the section in the middle of the viewport.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const close = useCallback(() => setOpen(false), []);

  // Mobile menu: lock scroll, close on Escape, move focus in and back out.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
          solid ? "border-b border-white/[0.06] bg-ink-950/95 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.9)] backdrop-blur-md" : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:h-20">
          <a href="#home" onClick={close} className="group flex items-center gap-3" aria-label={`${business.name}, back to top`}>
            <Image src={logo} alt="" width={64} height={51} className="h-11 w-auto transition-transform duration-300 group-hover:-rotate-3 lg:h-[3.25rem]" preload />
            <span className="font-display leading-none uppercase">
              <span className="block text-[1.35rem] font-extrabold tracking-wide text-chalk italic">
                TNT <span className="text-brand">Mobile</span>
              </span>
              <span className="block text-[0.7rem] font-semibold tracking-[0.42em] text-steel-400">Detailing</span>
            </span>
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = active === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative px-3.5 py-2 font-display text-[0.95rem] font-semibold tracking-[0.14em] uppercase transition-colors ${
                        isActive ? "text-chalk" : "text-steel-400 hover:text-chalk"
                      }`}
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left -skew-x-[30deg] bg-brand transition-transform duration-300 ${
                          isActive ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            <a href={telHref} className="hidden items-center gap-2 font-display text-lg font-bold tracking-wider text-chalk transition-colors hover:text-brand-400 xl:flex">
              <Phone className="size-4 text-brand" aria-hidden="true" />
              {business.phone.display}
            </a>
            <a href="#contact" className="btn btn-primary hidden !px-6 !py-3 !text-[0.95rem] sm:inline-flex">
              Book Your Detail
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="-mr-2 inline-flex size-11 items-center justify-center text-chalk lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-7" /> : <Menu className="size-7" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu. Rendered outside <header>: its backdrop-filter would otherwise
          become the containing block for this fixed panel and collapse it. */}
      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!open}
        className="speed-lines fixed inset-x-0 top-[4.5rem] bottom-0 z-50 overflow-y-auto bg-ink-950 lg:hidden"
      >
        <nav aria-label="Mobile" className="flex min-h-full flex-col px-5 pt-6 pb-28 sm:px-8">
          <ul className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={close}
                  className="flex items-baseline gap-4 py-4 font-display text-4xl font-extrabold tracking-wide text-chalk uppercase italic transition-colors hover:text-brand-400"
                >
                  <span className="font-display text-sm font-semibold tracking-widest text-brand not-italic">0{i + 1}</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-4">
            <a href="#contact" onClick={close} className="btn btn-primary w-full">
              Book Your Detail
            </a>
            <a href={telHref} className="btn btn-ghost w-full">
              <Phone className="size-4" aria-hidden="true" /> Call {business.phone.display}
            </a>
          </div>
          <a
            href={business.links.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 text-steel-300 hover:text-chalk"
          >
            <FacebookIcon className="size-5" /> Follow us on Facebook
          </a>
        </nav>
      </div>
    </>
  );
}
