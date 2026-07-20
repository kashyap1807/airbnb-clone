import { listing } from "@/data/listing";
import { amenityIcons } from "../icons";

export default function Amenities() {
  return (
    <section
      id="amenities"
      className="scroll-mt-24 border-t border-line-soft py-8"
    >
      <h2 className="text-[22px] font-semibold">What this place offers</h2>

      <ul className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4">
        {listing.amenities.map((amenity) => {
          const Icon = amenityIcons[amenity.icon];
          const unavailable = "unavailable" in amenity && amenity.unavailable;
          return (
            <li key={amenity.label} className="flex items-center gap-4 py-1">
              {/* Unavailable amenities get a diagonal slash over the glyph. */}
              <span className="relative h-6 w-6 shrink-0">
                <Icon
                  className={`h-6 w-6 ${unavailable ? "text-ink-muted" : "text-ink"}`}
                />
                {unavailable && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <span className="h-[26px] w-px rotate-45 bg-ink-muted" />
                  </span>
                )}
              </span>
              <span
                className={`text-base ${
                  unavailable ? "text-ink-muted line-through" : ""
                }`}
              >
                {amenity.label}
              </span>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        className="mt-8 rounded-lg border border-ink px-5 py-3 text-sm font-medium transition-colors hover:bg-surface-alt active:scale-[0.98]"
      >
        Show all {listing.amenities.length} amenities
      </button>
    </section>
  );
}
