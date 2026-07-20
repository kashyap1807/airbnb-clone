import { listing } from "@/data/listing";
import { thingsToKnowIcons } from "../icons";

const { cancellation, houseRules, safety } = listing.thingsToKnow;
const COLUMNS = [cancellation, houseRules, safety];

export default function ThingsToKnow() {
  return (
    <section className="border-t border-line-soft py-12">
      <h2 className="text-[22px] font-semibold">Things to know</h2>

      <div className="mt-6 grid grid-cols-3 gap-8">
        {COLUMNS.map((column) => {
          const Icon = thingsToKnowIcons[column.icon];
          return (
            <div key={column.title}>
              <Icon className="h-6 w-6 text-ink" />
              <h3 className="mt-3 text-base font-semibold">{column.title}</h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                {column.items.map((item) => (
                  <li key={item} className="leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="mt-3 text-sm font-medium underline underline-offset-2 transition-opacity hover:opacity-70"
              >
                Learn more
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}