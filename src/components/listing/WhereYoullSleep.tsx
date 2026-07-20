import Image from "next/image";
import { listing } from "@/data/listing";
import { sleepingIcons } from "../icons";

export default function WhereYoullSleep() {
  return (
    <section className="border-t border-line-soft py-8">
      <h2 className="text-[22px] font-semibold">Where you&apos;ll sleep</h2>

      <ul className="mt-6 grid grid-cols-2 gap-5">
        {listing.sleeping.map((space) => {
          const Icon = sleepingIcons[space.icon];
          return (
            <li
              key={space.name}
              className="overflow-hidden rounded-xl border border-line-soft"
            >
              <span className="relative block aspect-[3/2]">
                <Image
                  src={space.image}
                  alt={`${space.name} — ${space.detail}`}
                  fill
                  sizes="(min-width: 1024px) 340px, 50vw"
                  className="object-cover"
                />
              </span>
              <div className="p-4">
                <Icon className="h-6 w-6 text-ink" />
                <p className="mt-3 text-base font-medium">{space.name}</p>
                <p className="text-sm text-ink-muted">{space.detail}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
