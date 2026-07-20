"use client";

import { useEffect, useState } from "react";
import { listing } from "@/data/listing";
import { StarIcon } from "../icons";

const SECTIONS = [
  { id: "photos", label: "Photos" },
  { id: "amenities", label: "Amenities" },
  { id: "reviews", label: "Reviews" },
  { id: "location", label: "Location" },
] as const;

/**
 * Secondary navigation that slides in once the hero has scrolled away. Its tabs
 * jump to the matching page section and highlight whichever section is in view.
 */
export default function StickyNav() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState<string>("photos");

  // Reveal the bar once the sentinel placed after the gallery leaves the top.
  useEffect(() => {
    const sentinel = document.getElementById("sticky-nav-sentinel");
    if (!sentinel) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { rootMargin: "0px" }
    );
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

  // Track which section is currently under the sticky bar.
  useEffect(() => {
    const targets = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (targets.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const inView = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (inView) setActive(inView.target.id);
      },
      { rootMargin: "-72px 0px -70% 0px", threshold: 0 }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  function jump(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div
      className={`fixed inset-x-0 top-0 z-40 border-b border-line-soft bg-surface transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <div className="mx-auto flex h-[72px] max-w-[1120px] items-center justify-between px-10 xl:px-0">
        <nav aria-label="Listing sections" className="flex items-center gap-2">
          {SECTIONS.map((section) => (
            <button
              key={section.id}
              type="button"
              tabIndex={visible ? 0 : -1}
              onClick={() => jump(section.id)}
              aria-current={active === section.id ? "true" : undefined}
              className={`border-b-2 px-2 py-6 text-sm transition-colors ${
                active === section.id
                  ? "border-ink font-medium text-ink"
                  : "border-transparent text-ink-soft hover:text-ink"
              }`}
            >
              {section.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-semibold">
              {listing.price.total}{" "}
              <span className="font-normal text-ink">
                for {listing.price.nights} nights
              </span>
            </p>
            <p className="flex items-center justify-end gap-1 text-xs text-ink-soft">
              <StarIcon className="h-2.5 w-2.5" />
              {listing.rating} · {listing.reviewCount} reviews
            </p>
          </div>
          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={() => jump("photos")}
            className="rounded-full bg-gradient-to-r from-cta-from via-cta-via to-cta-to px-6 py-2.5 text-sm font-semibold text-white transition-transform duration-150 hover:brightness-110 active:scale-[0.98]"
          >
            Reserve
          </button>
        </div>
      </div>
    </div>
  );
}