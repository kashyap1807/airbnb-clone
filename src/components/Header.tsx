"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { GlobeIcon, MenuIcon, SearchIcon } from "./icons";

const MENU_ITEMS = [
  ["Sign up", true],
  ["Log in", false],
  ["divider", false],
  ["Gift cards", false],
  ["Airbnb your home", false],
  ["Help Centre", false],
] as const;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Dismiss on outside click or Escape, returning focus to the trigger so the
  // keyboard user isn't dumped at the top of the document.
  useEffect(() => {
    if (!menuOpen) return;

    function onPointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (
        !menuRef.current?.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        setMenuOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    }

    // Tabbing past the last item should dismiss the menu — otherwise a keyboard
    // user ends up operating the page with a menu still open behind them.
    function onFocusIn(event: FocusEvent) {
      const target = event.target as Node;
      if (
        !menuRef.current?.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-30 border-b border-line-soft bg-surface">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-4 px-10 xl:px-20">
        {/* Logo */}
        <Link
          href="/"
          aria-label="Airbnb homepage"
          className="flex shrink-0 items-center gap-1 text-rausch"
        >
          <Image
            src="/images/airbnb-logo.png"
            alt="Airbnb"
            width={2308}
            height={722}
            priority
            className="h-8 w-auto"
          />
        </Link>

        {/* Search pill */}
        <div className="flex flex-1 justify-center">
          <div className="flex h-[48px] items-center rounded-full border border-line bg-surface pl-2 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_4px_12px_rgba(0,0,0,0.05)] transition-shadow duration-200 hover:shadow-[0_2px_4px_rgba(0,0,0,0.12),0_6px_16px_rgba(0,0,0,0.08)]">
            <Image
              src="/images/searchbar-house.png"
              alt=""
              aria-hidden="true"
              width={50}
              height={50}
              className="ml-1 mr-1 h-12 w-12 object-contain"
            />
            <button
              type="button"
              className="h-full rounded-full px-4 text-sm font-medium transition-colors hover:bg-surface-alt"
            >
              Anywhere
            </button>
            <span aria-hidden="true" className="h-6 w-px bg-line" />
            <button
              type="button"
              className="h-full rounded-full px-5 text-sm font-medium transition-colors hover:bg-surface-alt"
            >
              Anytime
            </button>
            <span aria-hidden="true" className="h-6 w-px bg-line" />
            <button
              type="button"
              className="flex h-full items-center gap-3 rounded-full pl-5 pr-2 text-sm text-ink-muted transition-colors hover:bg-surface-alt"
            >
              Add guests
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rausch text-white">
                <SearchIcon className="h-4 w-4" />
                <span className="sr-only">Search</span>
              </span>
            </button>
          </div>
        </div>

        {/* Right-hand controls */}
        <nav className="flex shrink-0 items-center gap-1">
          <a
            href="#"
            className="hidden rounded-full px-4 py-3 text-sm font-medium transition-colors hover:bg-surface-alt lg:block"
          >
            Become a host
          </a>
          <button
            type="button"
            aria-label="Choose a language and currency"
            className="flex items-center rounded-full border border-line p-3 transition-shadow duration-200 hover:shadow-[0_2px_4px_rgba(0,0,0,0.18)]"
          >
            <GlobeIcon className="h-4 w-4" />
          </button>

          <div className="relative">
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-haspopup="true"
              aria-label="Main navigation menu"
              className="flex items-center rounded-full border border-line p-3 transition-shadow duration-200 hover:shadow-[0_2px_4px_rgba(0,0,0,0.18)]"
            >
              <MenuIcon className="h-4 w-4" />
            </button>

            {/* Deliberately not role="menu": that role promises arrow-key
                traversal and a single tab stop. These are plain buttons in
                normal tab order, so the semantics should say so. */}
            {menuOpen && (
              <div
                ref={menuRef}
                className="absolute right-0 top-[calc(100%+8px)] w-60 overflow-hidden rounded-xl border border-line-soft bg-surface py-2 shadow-[0_2px_16px_rgba(0,0,0,0.12)]"
              >
                {MENU_ITEMS.map(([label, bold], i) =>
                  label === "divider" ? (
                    <hr key={i} className="my-2 border-line-soft" />
                  ) : (
                    <button
                      key={label}
                      type="button"
                      className={`block w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-surface-alt ${
                        bold ? "font-semibold" : "font-normal"
                      }`}
                    >
                      {label}
                    </button>
                  ),
                )}
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
