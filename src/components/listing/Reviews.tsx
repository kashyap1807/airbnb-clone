import Image from "next/image";
import { listing } from "@/data/listing";
import { categoryIcons, LaurelIcon, reviewTagIcons, StarIcon } from "../icons";

function OverallColumn() {
  return (
    <div className="min-w-[184px] px-6">
      <p className="text-base font-medium">Overall rating</p>
      <dl className="mt-2 space-y-1">
        {listing.ratingHistogram.map((row) => (
          <div key={row.stars} className="flex items-center gap-2">
            <dt className="w-2 text-xs text-ink-muted">{row.stars}</dt>
            <dd className="flex-1">
              <span className="block h-1 overflow-hidden rounded-full bg-line-soft">
                <span
                  className="block h-full rounded-full bg-ink"
                  style={{ width: `${row.fraction * 100}%` }}
                />
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function CategoryColumn({
  label,
  value,
  icon,
  last,
}: {
  label: string;
  value: number;
  icon: keyof typeof categoryIcons;
  last: boolean;
}) {
  const Icon = categoryIcons[icon];
  return (
    <div
      className={`flex min-w-[148px] flex-col justify-between px-6 ${
        last ? "" : "border-r border-line-soft"
      }`}
    >
      <p className="text-base font-medium">{label}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-lg font-semibold">{value.toFixed(1)}</span>
        <Icon className="h-9 w-9 text-ink" />
      </div>
    </div>
  );
}

export default function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-28 border-t border-line-soft py-12"
    >
      <h2 id="reviews-heading" className="sr-only">
        Reviews
      </h2>

      {/* Guest-favourite hero */}
      <div className="flex flex-col items-center text-center">
        <div className="flex items-center justify-center gap-2 text-ink">
          <LaurelIcon className="h-16 w-16" />
          <span className="text-[64px] font-semibold leading-none tracking-tight">
            {listing.rating}
          </span>
          <LaurelIcon className="h-16 w-16 -scale-x-100" />
        </div>
        <p className="mt-4 text-xl font-semibold">Guest favourite</p>
        <p className="mt-1 max-w-[360px] text-[15px] text-ink-soft">
          {listing.guestFavouriteReason}
        </p>
        <button
          type="button"
          className="mt-1 text-xs underline underline-offset-2 transition-opacity hover:opacity-70"
        >
          How reviews work
        </button>
      </div>

      {/* Category breakdown, divided into columns like Airbnb */}
      <div className="mt-10 overflow-x-auto no-scrollbar">
        <div className="flex min-w-max items-stretch divide-line-soft border-line-soft py-2">
          <div className="border-r border-line-soft">
            <OverallColumn />
          </div>
          {listing.ratingBreakdown.map((row, i) => (
            <CategoryColumn
              key={row.label}
              label={row.label}
              value={row.value}
              icon={row.icon}
              last={i === listing.ratingBreakdown.length - 1}
            />
          ))}
        </div>
      </div>

      {/* Topic chips */}
      <ul className="mt-8 flex flex-wrap gap-3">
        {listing.reviewTags.map((tag) => {
          const Icon = reviewTagIcons[tag.icon];
          return (
            <li key={tag.label}>
              <span className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm">
                <Icon className="h-4 w-4 text-ink" />
                {tag.label}
                <span className="text-ink-muted">{tag.count}</span>
              </span>
            </li>
          );
        })}
      </ul>

      {/* Review cards */}
      <ul className="mt-12 grid grid-cols-2 gap-x-16 gap-y-10">
        {listing.reviews.map((review) => (
          <li key={review.id}>
            <div className="flex items-center gap-3">
              <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                <Image
                  src={review.avatar}
                  alt=""
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </span>
              <div>
                <p className="text-sm font-semibold">{review.name}</p>
                <p className="text-xs text-ink-muted">{review.location}</p>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span
                className="flex gap-0.5"
                role="img"
                aria-label="Rated 5 out of 5 stars"
              >
                {Array.from({ length: 5 }, (_, i) => (
                  <StarIcon key={i} className="h-2.5 w-2.5" />
                ))}
              </span>
              <span aria-hidden="true" className="text-xs text-ink-muted">
                ·
              </span>
              <span className="text-xs text-ink-muted">{review.date}</span>
            </div>

            <p className="mt-2 text-base leading-relaxed">{review.body}</p>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="mt-10 rounded-lg border border-ink px-5 py-3 text-sm font-medium transition-colors hover:bg-surface-alt active:scale-[0.98]"
      >
        Show all {listing.reviewCount} reviews
      </button>
    </section>
  );
}