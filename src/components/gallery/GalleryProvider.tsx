"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { photos } from "@/data/listing";
import PhotoTour from "./PhotoTour";
import Lightbox from "./Lightbox";

type View = "none" | "tour" | "lightbox";

type GalleryContext = {
  openTour: () => void;
  closeTour: () => void;
  /** Opens the single-photo viewer at `index` in the flat photo list. */
  openLightbox: (index: number) => void;
  closeLightbox: () => void;
  next: () => void;
  prev: () => void;
  index: number;
  total: number;
};

const Ctx = createContext<GalleryContext | null>(null);

export function useGallery() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useGallery must be used inside <GalleryProvider>");
  return ctx;
}

export default function GalleryProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View>("none");
  const [index, setIndex] = useState(0);
  const total = photos.length;

  const openTour = useCallback(() => setView("tour"), []);
  const closeTour = useCallback(() => setView("none"), []);

  const openLightbox = useCallback((i: number) => {
    setIndex(i);
    setView("lightbox");
  }, []);

  // The lightbox is always entered from the tour, so dismissing it drops the
  // user back into the tour rather than all the way out to the page.
  const closeLightbox = useCallback(() => setView("tour"), []);

  const next = useCallback(
    () => setIndex((i) => (i + 1) % total),
    [total]
  );
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + total) % total),
    [total]
  );

  const value = useMemo(
    () => ({
      openTour,
      closeTour,
      openLightbox,
      closeLightbox,
      next,
      prev,
      index,
      total,
    }),
    [openTour, closeTour, openLightbox, closeLightbox, next, prev, index, total]
  );

  return (
    <Ctx.Provider value={value}>
      {children}
      {/* The tour stays mounted beneath the lightbox — unmounting it would
          reset its scroll position and detach the photo button we need to
          return focus to. `active` marks which layer owns the keyboard. */}
      <PhotoTour
        open={view === "tour" || view === "lightbox"}
        active={view === "tour"}
      />
      <Lightbox open={view === "lightbox"} />
    </Ctx.Provider>
  );
}
