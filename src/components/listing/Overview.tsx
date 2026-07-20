import Image from "next/image";
import { listing } from "@/data/listing";
import { highlightIcons } from "../icons";
import GuestFavourite from "./GuestFavourite";

export default function Overview() {
  return (
    <>
      <div className="flex items-start justify-between gap-4 pb-2">
        <div>
          <h2 className="text-[22px] font-semibold">{listing.type}</h2>
          <p className="mt-1 text-base text-ink">{listing.occupancy}</p>
        </div>        
      </div>

      {/* Guest favourite band sits directly under the title, as on Airbnb. */}
      <GuestFavourite />

      {/* Host row */}
      <div className="flex items-center gap-4 border-t border-line-soft py-6">
        <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
          <Image
            src={listing.host.avatar}
            alt=""
            fill
            sizes="44px"
            className="object-cover"
          />
        </span>
        <div>
          <p className="text-sm font-semibold">
            Hosted by {listing.host.name}
          </p>
          <p className="text-sm text-ink-muted">
            {listing.host.isSuperhost ? "Superhost · " : ""}
            {listing.host.yearsHosting} years hosting
          </p>
        </div>
      </div>

      {/* Highlights */}
      <ul className="space-y-6 border-t border-line-soft py-6">
        {listing.highlights.map((item) => {
          const Icon = highlightIcons[item.icon];
          return (
            <li key={item.title} className="flex items-start gap-5">
              <Icon className="mt-0.5 h-6 w-6 shrink-0 text-ink" />
              <div>
                <p className="text-base font-medium">{item.title}</p>
                <p className="text-sm leading-snug text-ink-muted">
                  {item.body}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Description */}
      <div className="border-t border-line-soft py-6">
        <p className="text-base leading-relaxed">{listing.description}</p>
      </div>
    </>
  );
}
