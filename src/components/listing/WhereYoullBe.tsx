import { listing } from "@/data/listing";
import { HomeMarkerIcon, SearchIcon } from "../icons";

/** A stylised, static map stand-in — no tiles to load, but reads as a map. */
function MapCanvas() {
  return (
    <div className="relative h-[480px] w-full overflow-hidden rounded-xl border border-line-soft">
      <svg
        viewBox="0 0 800 480"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="800" height="480" fill="#aadaff" />
        {/* Land mass cut by a diagonal coastline. */}
        <path d="M170 0 L800 0 L800 480 L250 480 Z" fill="#e8f3e2" />
        {/* Parks / greens. */}
        <circle cx="300" cy="150" r="70" fill="#cfe8c2" />
        <circle cx="560" cy="330" r="90" fill="#cfe8c2" />
        <circle cx="470" cy="120" r="45" fill="#cfe8c2" />
        {/* Roads. */}
        <g stroke="#ffffff" strokeWidth="6" fill="none" strokeLinecap="round">
          <path d="M250 480 L430 250 L560 80" />
          <path d="M330 470 L470 300 L700 240" />
          <path d="M200 120 L470 300" />
        </g>
      </svg>

      {/* Home marker at the centre. */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink shadow-lg ring-4 ring-black/10">
          <HomeMarkerIcon className="h-5 w-5" />
        </span>
      </div>

      {/* Search chip. */}
      <button
        type="button"
        aria-label="Search this area"
        className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-surface shadow-md transition-transform hover:scale-105"
      >
        <SearchIcon className="h-4 w-4" />
      </button>

      {/* Zoom controls. */}
      <div className="absolute right-4 top-4 flex flex-col overflow-hidden rounded-lg bg-surface shadow-md">
        <button
          type="button"
          aria-label="Zoom in"
          className="flex h-9 w-9 items-center justify-center border-b border-line-soft text-lg leading-none transition-colors hover:bg-surface-alt"
        >
          +
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          className="flex h-9 w-9 items-center justify-center text-lg leading-none transition-colors hover:bg-surface-alt"
        >
          −
        </button>
      </div>
    </div>
  );
}

export default function WhereYoullBe() {
  return (
    <section
      id="location"
      className="scroll-mt-28 border-t border-line-soft py-12"
    >
      <h2 className="text-[22px] font-semibold">Where you&apos;ll be</h2>
      <p className="mt-1 text-base text-ink-muted">{listing.location.area}</p>

      <div className="mt-6">
        <MapCanvas />
      </div>

      <h3 className="mt-8 text-lg font-semibold">Neighbourhood highlights</h3>
      <p className="mt-3 max-w-[680px] text-base leading-relaxed text-ink-soft">
        {listing.location.neighbourhood}
      </p>
      <button
        type="button"
        className="mt-4 flex items-center gap-1 text-sm font-medium underline underline-offset-2 transition-opacity hover:opacity-70"
      >
        Show more
        <span aria-hidden="true">›</span>
      </button>
    </section>
  );
}