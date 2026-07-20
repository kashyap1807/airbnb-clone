import {
  FacebookIcon,
  GlobeIcon,
  InstagramIcon,
  TwitterXIcon,
} from "./icons";

const COLUMNS = [
  [
    "Help Centre",
    "Get help with a safety issue",
    "AirCover",
    "Anti-discrimination",
    "Disability support",
    "Cancellation options",
    "Report neighbourhood concern",
  ],
  [
    "Airbnb your home",
    "Airbnb your experience",
    "Airbnb your service",
    "AirCover for Hosts",
    "Hosting resources",
    "Community forum",
    "Hosting responsibly",
    "Join a free hosting class",
    "Find a co-host",
    "Refer a host",
  ],
  [
    "2026 Summer Release",
    "Newsroom",
    "Careers",
    "Investors",
    "Airbnb.org emergency stays",
  ],
];

export default function Footer() {
  return (
    <footer className="border-t border-line-soft bg-surface-alt">
      <div className="mx-auto max-w-[1120px] px-10 py-12 xl:px-0">
        <div className="grid grid-cols-3 gap-8 border-b border-line pb-10">
          {COLUMNS.map((links, i) => (
            <ul key={i} className="space-y-3">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[13px] text-ink-soft underline-offset-2 transition-colors hover:underline"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>

        <div className="flex items-center justify-between pt-6 text-[13px] text-ink-soft">
          <p>© 2026 Airbnb, Inc. · Privacy · Terms · Company details</p>

          <div className="flex items-center gap-5">
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg px-1 py-1 font-medium text-ink transition-colors hover:bg-line-soft"
            >
              <GlobeIcon className="h-4 w-4" />
              English (IN)
            </button>
            <span className="font-medium text-ink">₹ INR</span>
            <div className="flex items-center gap-4 text-ink">
              <a href="#" aria-label="Airbnb on Facebook" className="transition-opacity hover:opacity-70">
                <FacebookIcon className="h-[18px] w-[18px]" />
              </a>
              <a href="#" aria-label="Airbnb on X" className="transition-opacity hover:opacity-70">
                <TwitterXIcon className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Airbnb on Instagram" className="transition-opacity hover:opacity-70">
                <InstagramIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}