import Image from "next/image";
import { listing } from "@/data/listing";
import { hostFactIcons, StarIcon } from "../icons";

const { host } = listing;

export default function MeetYourHost() {
  return (
    <section className="border-t border-line-soft py-12">
      <h2 className="text-[22px] font-semibold">Meet your host</h2>

      <div className="mt-6 grid grid-cols-[340px_1fr] gap-12">
        {/* Host card + facts */}
        <div>
        <div className="rounded-2xl border border-line-soft bg-surface p-6 shadow-[0_6px_16px_rgba(0,0,0,0.12)]">
          <div className="flex items-center gap-6">
            <div className="flex flex-col items-center text-center">
              <span className="relative h-24 w-24 overflow-hidden rounded-full bg-ink">
                <Image
                  src={host.avatar}
                  alt={`${host.fullName}, host`}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </span>
              <p className="mt-3 text-2xl font-semibold">{host.fullName}</p>
              <p className="text-xs font-medium">Host</p>
            </div>

            <dl className="space-y-3">
              <div>
                <dt className="text-xl font-semibold">
                  {host.reviews.toLocaleString("en-IN")}
                </dt>
                <dd className="text-xs text-ink-soft">Reviews</dd>
              </div>
              <div className="border-t border-line-soft pt-3">
                <dt className="flex items-center gap-1 text-xl font-semibold">
                  {host.rating}
                  <StarIcon className="h-3.5 w-3.5" />
                </dt>
                <dd className="text-xs text-ink-soft">Rating</dd>
              </div>
              <div className="border-t border-line-soft pt-3">
                <dt className="text-xl font-semibold">{host.yearsHosting}</dt>
                <dd className="text-xs text-ink-soft">Years hosting</dd>
              </div>
            </dl>
          </div>

        </div>

        {/* Host facts sit under the card, each with an icon, as on Airbnb. */}
        <ul className="mt-6 space-y-4">
          {host.facts.map((fact) => {
            const FactIcon = hostFactIcons[fact.icon];
            return (
              <li key={fact.text} className="flex items-center gap-4 text-sm">
                <FactIcon className="h-6 w-6 shrink-0 text-ink" />
                {fact.text}
              </li>
            );
          })}
        </ul>
      </div>

        {/* Co-hosts + details */}
        <div>
          <h3 className="text-base font-semibold">Co-hosts</h3>
          <ul className="mt-4 grid grid-cols-3 gap-x-6 gap-y-4">
            {host.coHosts.map((coHost) => (
              <li key={coHost.name} className="flex items-center gap-3">
                <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src={coHost.avatar}
                    alt=""
                    fill
                    sizes="32px"
                    className="object-cover"
                  />
                </span>
                <span className="truncate text-sm">{coHost.name}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-8 text-base font-semibold">Host details</h3>
          <p className="mt-2 text-sm text-ink-soft">
            Response rate: {host.responseRate}
          </p>
          <p className="text-sm text-ink-soft">
            Responds {host.responseTime}
          </p>

          <button
            type="button"
            className="mt-6 rounded-lg border border-ink px-6 py-3 text-sm font-medium transition-colors hover:bg-surface-alt active:scale-[0.98]"
          >
            Message host
          </button>

          <p className="mt-6 flex items-start gap-2 text-xs text-ink-muted">
            <span aria-hidden="true">🛡️</span>
            To help protect your payment, always use Airbnb to send money and
            communicate with hosts.
          </p>
        </div>
      </div>
    </section>
  );
}