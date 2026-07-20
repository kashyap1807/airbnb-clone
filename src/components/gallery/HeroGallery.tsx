"use client";

import Image from "next/image";
import { photos } from "@/data/listing";
import { GridIcon } from "../icons";
import { useGallery } from "./GalleryProvider";

/** Airbnb's hero is one large photo plus a 2x2 block of four. */
const HERO = photos.slice(0, 5);

export default function HeroGallery() {
  const { openTour } = useGallery();

  return (
    <section className="relative" aria-label="Photos of this place">
      <div className="grid h-[430px] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-xl">
        {HERO.map((photo, i) => (
          <button
            key={photo.id}
            type="button"
            onClick={openTour}
            aria-label={`View photo ${i + 1} of ${photos.length} — opens the photo tour`}
            className={`group relative overflow-hidden ${
              i === 0 ? "col-span-2 row-span-2" : ""
            }`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              /* The lead photo occupies half the 1120px shell; the rest a quarter. */
              sizes={i === 0 ? "560px" : "280px"}
              priority={i === 0}
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
            />
            {/* Airbnb darkens the hovered tile rather than lifting it. */}
            <span className="absolute inset-0 bg-black/0 transition-colors duration-200 group-hover:bg-black/10" />
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={openTour}
        className="absolute bottom-6 right-6 flex items-center gap-2 rounded-lg border border-ink bg-surface px-4 py-[7px] text-sm font-medium shadow-sm transition-transform duration-150 hover:scale-[1.02] hover:bg-surface-alt active:scale-[0.98]"
      >
        <GridIcon className="h-3.5 w-3.5" />
        Show all photos
      </button>
    </section>
  );
}
