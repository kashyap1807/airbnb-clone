import { listing } from "@/data/listing";
import { LaurelIcon, StarIcon } from "../icons";

/** The "Guest favourite" band Airbnb shows directly under the title. */
export default function GuestFavourite() {
  const full = Math.round(listing.rating);

  return (
    <div className="my-6 flex items-center justify-between gap-4 rounded-2xl border border-line-soft px-6 py-4">
      <div className="flex items-center gap-3">
        <LaurelIcon className="h-11 w-11 text-ink" />
        <div className="text-center">
          <p className="text-sm font-semibold">Guest favourite</p>
        </div>
        <LaurelIcon className="h-11 w-11 -scale-x-100 text-ink" />
        <p className="mx-auto max-w-[240px] text-xs leading-snug text-ink-muted">
          {listing.guestFavouriteBlurb}
        </p>
      </div>

      <div className="flex items-center gap-8 pr-2">
        <div className="text-center">
          <p className="text-[22px] font-semibold leading-none">
            {listing.rating}
          </p>
          <div
            className="mt-1.5 flex justify-center gap-0.5"
            role="img"
            aria-label={`${listing.rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }, (_, i) => (
              <StarIcon
                key={i}
                className={`h-2.5 w-2.5 ${i < full ? "text-ink" : "text-line"}`}
              />
            ))}
          </div>
        </div>

        <a
          href="#reviews"
          className="text-center transition-opacity hover:opacity-70"
        >
          <p className="text-[22px] font-semibold leading-none">
            {listing.reviewCount}
          </p>
          <p className="mt-1.5 text-xs underline underline-offset-2">Reviews</p>
        </a>
      </div>
    </div>
  );
}