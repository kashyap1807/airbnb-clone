"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { photoIndexById, rooms } from "@/data/listing";
import { ChevronLeftIcon, HeartIcon, ShareIcon } from "../icons";
import {
  useEscape,
  useFocusRestore,
  useFocusTrap,
  useInitialFocus,
  useScrollLock,
} from "@/lib/hooks";
import { useGallery } from "./GalleryProvider";

const slugify = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

export default function PhotoTour({
  open,
  active,
}: {
  open: boolean;
  /** False while the lightbox is stacked on top of this tour. */
  active: boolean;
}) {
  const { closeTour, openLightbox } = useGallery();
  const [saved, setSaved] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useScrollLock(open);
  useFocusRestore(open);
  useInitialFocus(panelRef, open);
  useFocusTrap(panelRef, active);
  useEscape(active, closeTour);

  const jumpToRoom = useCallback((name: string) => {
    document
      .getElementById(`room-${slugify(name)}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Photo tour"
          tabIndex={-1}
          /* While the lightbox is on top, the tour must not be focusable or
             reachable by assistive tech, even though it stays in the DOM. */
          inert={!active}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
          className="fixed inset-0 z-50 overflow-y-auto bg-surface outline-none"
        >
          {/* Top bar */}
          <div className="sticky top-0 z-10 flex h-16 items-center justify-between bg-surface px-6">
            <button
              type="button"
              onClick={closeTour}
              aria-label="Close photo tour"
              className="-ml-2 rounded-full p-2.5 transition-colors hover:bg-surface-alt"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>

            <h1 className="text-sm font-medium">Photo tour</h1>

            <div className="flex items-center gap-1">
              <button
                type="button"
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium underline underline-offset-2 transition-colors hover:bg-surface-alt"
              >
                <ShareIcon className="h-4 w-4" />
                Share
              </button>
              <button
                type="button"
                onClick={() => setSaved((s) => !s)}
                aria-pressed={saved}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium underline underline-offset-2 transition-colors hover:bg-surface-alt"
              >
                <HeartIcon
                  className={`h-4 w-4 transition-colors duration-200 ${
                    saved ? "fill-rausch text-rausch" : "fill-transparent"
                  }`}
                />
                {saved ? "Saved" : "Save"}
              </button>
            </div>
          </div>

          <div className="mx-auto max-w-[1000px] px-6 pb-24">
            {/* Room jump-nav */}
            <nav
              aria-label="Jump to a room"
              className="grid grid-cols-4 gap-4 py-6 sm:grid-cols-6 lg:grid-cols-8"
            >
              {rooms.map((room) => (
                <button
                  key={room.name}
                  type="button"
                  onClick={() => jumpToRoom(room.name)}
                  className="group text-left"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-lg">
                    <Image
                      src={room.photos[0].src}
                      alt=""
                      fill
                      sizes="110px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </span>
                  <span className="mt-1.5 block truncate text-xs text-ink-muted transition-colors group-hover:text-ink">
                    {room.name}
                  </span>
                </button>
              ))}
            </nav>

            {/* Room sections */}
            {rooms.map((room) => (
              <section
                key={room.name}
                id={`room-${slugify(room.name)}`}
                aria-labelledby={`heading-${slugify(room.name)}`}
                className="scroll-mt-20 border-t border-line-soft py-10 lg:grid lg:grid-cols-[1fr_2fr] lg:gap-10"
              >
                <div className="mb-4 lg:mb-0">
                  <h2
                    id={`heading-${slugify(room.name)}`}
                    className="text-[22px] font-semibold"
                  >
                    {room.name}
                  </h2>
                  <p className="mt-1 text-sm text-ink-muted">{room.caption}</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {room.photos.map((photo, i) => {
                    /* The lead photo runs full width. If that leaves an odd
                       number behind, the trailing photo runs full width too —
                       otherwise the room ends on a dangling half-width tile. */
                    const count = room.photos.length;
                    const wide =
                      i === 0 || (i === count - 1 && (count - 1) % 2 === 1);

                    return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => openLightbox(photoIndexById.get(photo.id)!)}
                      aria-label={`Open ${photo.alt} in the photo viewer`}
                      className={`group relative aspect-[3/2] overflow-hidden rounded-lg ${
                        wide ? "col-span-2" : ""
                      }`}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes={wide ? "660px" : "330px"}
                        className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                      />
                      <span className="absolute inset-0 bg-black/0 transition-colors duration-200 group-hover:bg-black/10" />
                    </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
