import Image from "next/image";
import { listing } from "@/data/listing";
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from "../icons";

export default function MoreStaysNearby() {
  return (
    <section className="border-t border-line-soft py-12">
      <div className="flex items-center justify-between">
        <h2 className="text-[22px] font-semibold">More stays nearby</h2>
        <div className="flex items-center gap-3">
          <span className="text-sm text-ink-muted">1 / 2</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous stays"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-line transition-colors hover:bg-surface-alt"
            >
              <ChevronLeftIcon className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              aria-label="Next stays"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-line transition-colors hover:bg-surface-alt"
            >
              <ChevronRightIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <ul className="mt-6 grid grid-cols-5 gap-5">
        {listing.nearbyStays.map((stay) => (
          <li key={stay.id}>
            <a href="#" className="group block">
              <span className="relative block aspect-square overflow-hidden rounded-xl">
                <Image
                  src={stay.image}
                  alt={stay.title}
                  fill
                  sizes="200px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </span>
              <p className="mt-2 truncate text-sm font-medium">{stay.title}</p>
              <p className="mt-0.5 flex items-center gap-1 text-sm text-ink-soft">
                <span className="font-medium text-ink">{stay.price}</span>
                <span aria-hidden="true">·</span>
                <StarIcon className="h-2.5 w-2.5" />
                {stay.rating}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}