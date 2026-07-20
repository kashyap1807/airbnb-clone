import { listing } from "@/data/listing";
import { ChevronLeftIcon, ChevronRightIcon } from "../icons";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** November dates the host has blocked, to match the reference's struck cells. */
const UNAVAILABLE: Record<string, Set<number>> = {
  "2026-10": new Set([18, 19, 20, 21, 22, 23, 24, 29, 30]),
};

const [ciY, ciM, ciD] = listing.stay.checkIn;
const [, , coD] = listing.stay.checkOut;

type DayState = "blank" | "normal" | "start" | "end" | "between" | "unavailable";

function dayState(year: number, month: number, day: number): DayState {
  const isRangeMonth = year === ciY && month === ciM;
  if (isRangeMonth) {
    if (day === ciD) return "start";
    if (day === coD) return "end";
    if (day > ciD && day < coD) return "between";
  }
  if (UNAVAILABLE[`${year}-${month}`]?.has(day)) return "unavailable";
  return "normal";
}

function MonthGrid({ year, month }: { year: number; month: number }) {
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: number[] = [
    ...Array.from({ length: firstWeekday }, () => 0),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="w-[280px]">
      <p className="mb-4 text-center text-base font-semibold">
        {MONTH_NAMES[month]} {year}
      </p>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {WEEKDAYS.map((d, i) => (
              <th
                key={i}
                scope="col"
                className="pb-2 text-center text-[11px] font-medium text-ink-muted"
              >
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: Math.ceil(cells.length / 7) }, (_, week) => (
            <tr key={week}>
              {cells.slice(week * 7, week * 7 + 7).map((day, i) => {
                if (day === 0)
                  return <td key={i} className="h-10 w-10" aria-hidden="true" />;

                const state = dayState(year, month, day);
                const rangeBg =
                  state === "between" || state === "start" || state === "end"
                    ? "bg-surface-alt"
                    : "";
                const rounded =
                  state === "start"
                    ? "rounded-l-full"
                    : state === "end"
                      ? "rounded-r-full"
                      : "";

                return (
                  <td key={i} className={`p-0 text-center ${rangeBg} ${rounded}`}>
                    <span
                      className={`mx-auto flex h-10 w-10 items-center justify-center text-sm ${
                        state === "start" || state === "end"
                          ? "rounded-full bg-ink font-semibold text-white"
                          : state === "unavailable"
                            ? "text-ink-muted line-through"
                            : "rounded-full text-ink"
                      }`}
                    >
                      {day}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Calendar() {
  const [first, second] = listing.stay.months;

  return (
    <section id="calendar" className="border-t border-line-soft py-10">
      <h2 className="text-[22px] font-semibold">
        {listing.stay.nights} nights in {listing.stay.place}
      </h2>
      <p className="mt-1 text-sm text-ink-muted">{listing.stay.rangeLabel}</p>

      <div className="relative mt-8">
        {/* Month navigation arrows sit at the row's outer edges, as on Airbnb. */}
        <button
          type="button"
          aria-label="Previous month"
          className="absolute left-0 top-0 rounded-full p-2 transition-colors hover:bg-surface-alt"
        >
          <ChevronLeftIcon className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Next month"
          className="absolute right-0 top-0 rounded-full p-2 transition-colors hover:bg-surface-alt"
        >
          <ChevronRightIcon className="h-4 w-4" />
        </button>

        <div className="flex justify-center gap-8">
          <MonthGrid year={first.year} month={first.month} />
          <MonthGrid year={second.year} month={second.month} />
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          className="rounded-lg px-3 py-1.5 text-sm font-medium underline underline-offset-2 transition-colors hover:bg-surface-alt"
        >
          Clear dates
        </button>
      </div>
    </section>
  );
}