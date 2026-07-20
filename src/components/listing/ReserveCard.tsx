import { listing } from "@/data/listing";
import { ChevronDownIcon, FlagIcon, PriceTagIcon } from "../icons";

function PromoBanner() {
  return (
    <div className="mb-6 flex items-center gap-3 rounded-xl border border-line-soft px-4 py-3">
      <span
        aria-hidden="true"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#008a05]/10 text-[#008a05]"
      >
        <PriceTagIcon className="h-[18px] w-[18px]" />
      </span>
      <div className="flex-1">
        <p className="text-sm font-semibold leading-tight">
          {listing.promo.headline}
        </p>
        <p className="text-xs text-ink-muted underline underline-offset-2">
          {listing.promo.sub}
        </p>
      </div>
      <button
        type="button"
        className="rounded-lg bg-ink px-3 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-85 active:scale-95"
      >
        {listing.promo.cta}
      </button>
    </div>
  );
}

export default function ReserveCard() {
  return (
    <div className="sticky top-28">
      <PromoBanner />

      <div className="rounded-xl border border-line-soft p-6 shadow-[0_6px_16px_rgba(0,0,0,0.12)]">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-[22px] font-semibold">
            <span className="underline underline-offset-2">
              {listing.price.total}
            </span>{" "}
            <span className="text-base font-normal text-ink">
              for {listing.price.nights} nights
            </span>
          </p>          
        </div>

        {/* Date / guest selector */}
        <div className="mt-6 rounded-lg border border-line">
          <div className="grid grid-cols-2">
            <button
              type="button"
              className="rounded-tl-lg border-b border-r border-line px-3 py-2.5 text-left transition-colors hover:bg-surface-alt"
            >
              <span className="block text-[10px] font-semibold uppercase tracking-wide">
                Check-in
              </span>
              <span className="block text-sm text-ink">
                {listing.price.checkIn}
              </span>
            </button>
            <button
              type="button"
              className="rounded-tr-lg border-b border-line px-3 py-2.5 text-left transition-colors hover:bg-surface-alt"
            >
              <span className="block text-[10px] font-semibold uppercase tracking-wide">
                Checkout
              </span>
              <span className="block text-sm text-ink">
                {listing.price.checkOut}
              </span>
            </button>
          </div>
          <button
            type="button"
            className="flex w-full items-center justify-between rounded-b-lg px-3 py-2.5 text-left transition-colors hover:bg-surface-alt"
          >
            <span>
              <span className="block text-[10px] font-semibold uppercase tracking-wide">
                Guests
              </span>
              <span className="block text-sm text-ink">
                {listing.price.guests}
              </span>
            </span>
            <ChevronDownIcon className="h-4 w-4 shrink-0 text-ink" />
          </button>
        </div>

        <p className="mt-4 rounded-lg bg-surface-alt py-2.5 text-center text-sm text-ink-soft">
          Free cancellation before{" "}
          <span className="font-semibold text-ink">
            {listing.price.freeCancellationBefore}
          </span>
        </p>

        <button
          type="button"
          className="mt-4 w-full rounded-full bg-gradient-to-r from-cta-from via-cta-via to-cta-to py-3.5 text-base font-semibold text-white transition-transform duration-150 hover:brightness-110 active:scale-[0.98]"
        >
          Reserve
        </button>

        <p className="mt-3 text-center text-sm text-ink-muted">
          You won&apos;t be charged yet
        </p>
      </div>

      <div className="mt-6 flex justify-center">
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg px-2 py-1 text-sm text-ink-muted underline underline-offset-2 transition-colors hover:text-ink"
        >
          <FlagIcon className="h-4 w-4" />
          Report this listing
        </button>
      </div>
    </div>
  );
}