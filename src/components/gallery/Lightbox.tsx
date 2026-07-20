"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { photos } from "@/data/listing";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, GridIcon } from "../icons";
import {
  useEscape,
  useFocusRestore,
  useFocusTrap,
  useInitialFocus,
  useScrollLock,
} from "@/lib/hooks";
import { useGallery } from "./GalleryProvider";

export default function Lightbox({ open }: { open: boolean }) {
  const { closeLightbox, next, prev, index, total } = useGallery();
  const panelRef = useRef<HTMLDivElement>(null);

  // Slides follow the direction of travel, so stepping back feels like going
  // back rather than always sliding one way. React's sanctioned pattern for
  // deriving state from a changed value: adjust it during render, no ref read.
  const [prevIndex, setPrevIndex] = useState(index);
  const [direction, setDirection] = useState(0);
  if (index !== prevIndex) {
    // Account for wrap-around at both ends.
    if (prevIndex === total - 1 && index === 0) setDirection(1);
    else if (prevIndex === 0 && index === total - 1) setDirection(-1);
    else setDirection(index > prevIndex ? 1 : -1);
    setPrevIndex(index);
  }

  useScrollLock(open);
  useFocusRestore(open);
  useInitialFocus(panelRef, open);
  // The lightbox is always the top layer when open, so it always owns the keyboard.
  useFocusTrap(panelRef, open);
  useEscape(open, closeLightbox);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        prev();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, next, prev]);

  const photo = photos[index];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          /* Static name — the index lives in the polite live region below, so a
             screen reader announces the step once, not twice. */
          aria-label="Photo viewer"
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex flex-col bg-surface outline-none"
        >
          {/* Top bar */}
          <div className="flex h-16 shrink-0 items-center justify-between px-6">
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Back to photo tour"
              className="rounded-full p-2.5 transition-colors hover:bg-surface-alt"
            >
              <GridIcon className="h-4 w-4" />
            </button>

            <h1 className="text-sm font-medium">{photo.room}</h1>

            <div className="flex items-center gap-4">
              {/* Announced politely so the count doesn't interrupt arrow-key runs. */}
              <p aria-live="polite" className="text-sm text-ink-muted">
                {index + 1} / {total}
              </p>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo viewer"
                className="rounded-full p-2.5 transition-colors hover:bg-surface-alt"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Stage */}
          <div className="relative flex flex-1 items-center justify-center px-16 pb-16">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-6 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface transition-transform duration-150 hover:scale-105 hover:bg-surface-alt active:scale-95"
            >
              <ChevronLeftIcon className="h-3.5 w-3.5" />
            </button>

            <div className="relative h-full w-full max-w-[900px] overflow-hidden">
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, x: direction * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -40 }}
                  transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="900px"
                    priority
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-6 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface transition-transform duration-150 hover:scale-105 hover:bg-surface-alt active:scale-95"
            >
              <ChevronRightIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
