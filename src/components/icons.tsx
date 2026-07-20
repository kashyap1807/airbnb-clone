import type { SVGProps } from "react";

/**
 * Airbnb's icon set is stroke-based on a 32x32 grid, drawn in currentColor.
 * Every icon here is decorative — callers own the accessible name.
 */
type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      width={16}
      height={16}
      {...props}
    >
      {children}
    </svg>
  );
}

export function AirbnbLogo(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill="currentColor"
      width={32}
      height={32}
      {...props}
    >
      <path d="M12.001 18.275c-1.353-1.697-2.148-3.184-2.413-4.457-.263-1.027-.16-1.848.291-2.465.477-.71 1.188-1.056 2.121-1.056s1.643.345 2.12 1.063c.446.61.558 1.432.286 2.465-.291 1.298-1.085 2.785-2.412 4.458zm9.601 1.14c-.185 1.246-1.034 2.28-2.2 2.783-2.253.98-4.483-.583-6.392-2.704 3.157-3.951 3.74-7.028 2.385-9.018-.795-1.14-1.933-1.695-3.394-1.695-2.944 0-4.563 2.49-3.927 5.382.37 1.565 1.352 3.343 2.917 5.332-.98 1.085-1.91 1.856-2.732 2.333-.636.344-1.245.558-1.828.609-2.679.399-4.778-2.2-3.825-4.88.132-.345.395-.98.845-1.961l.025-.053c1.464-3.178 3.242-6.79 5.285-10.795l.053-.132.58-1.116c.45-.822.635-1.19 1.351-1.643.346-.21.77-.315 1.246-.315.954 0 1.698.558 2.016 1.007.158.239.345.557.582.953l.558 1.089.08.159c2.041 4.004 3.821 7.608 5.279 10.794l.026.025.533 1.22.318.764c.243.613.294 1.222.213 1.858zm1.22-2.39c-.186-.583-.505-1.271-.9-2.094v-.03c-1.889-4.006-3.642-7.608-5.307-10.844l-.111-.163C15.317 1.461 14.468 0 12.001 0c-2.44 0-3.476 1.695-4.535 3.898l-.081.16c-1.669 3.236-3.421 6.843-5.303 10.847v.053l-.559 1.22c-.21.504-.317.768-.345.847C-.172 20.74 2.611 24 5.98 24c.027 0 .132 0 .265-.027h.372c1.75-.213 3.554-1.325 5.384-3.317 1.829 1.989 3.635 3.104 5.382 3.317h.372c.133.027.239.027.265.027 3.37.003 6.152-3.261 4.802-6.975z" />
    </svg>
  );
}

// Full horizontal lockup: Bélo symbol + wordmark as a single graphic.
// currentColor drives both, so the parent's text colour tints the whole logo.
export function AirbnbFullLogo(props: IconProps) {
  return (
    <svg
      viewBox="0 0 106 26"
      role="img"
      aria-label="Airbnb"
      fill="currentColor"
      {...props}
    >
      <path
        transform="translate(0 1)"
        d="M12.001 18.275c-1.353-1.697-2.148-3.184-2.413-4.457-.263-1.027-.16-1.848.291-2.465.477-.71 1.188-1.056 2.121-1.056s1.643.345 2.12 1.063c.446.61.558 1.432.286 2.465-.291 1.298-1.085 2.785-2.412 4.458zm9.601 1.14c-.185 1.246-1.034 2.28-2.2 2.783-2.253.98-4.483-.583-6.392-2.704 3.157-3.951 3.74-7.028 2.385-9.018-.795-1.14-1.933-1.695-3.394-1.695-2.944 0-4.563 2.49-3.927 5.382.37 1.565 1.352 3.343 2.917 5.332-.98 1.085-1.91 1.856-2.732 2.333-.636.344-1.245.558-1.828.609-2.679.399-4.778-2.2-3.825-4.88.132-.345.395-.98.845-1.961l.025-.053c1.464-3.178 3.242-6.79 5.285-10.795l.053-.132.58-1.116c.45-.822.635-1.19 1.351-1.643.346-.21.77-.315 1.246-.315.954 0 1.698.558 2.016 1.007.158.239.345.557.582.953l.558 1.089.08.159c2.041 4.004 3.821 7.608 5.279 10.794l.026.025.533 1.22.318.764c.243.613.294 1.222.213 1.858zm1.22-2.39c-.186-.583-.505-1.271-.9-2.094v-.03c-1.889-4.006-3.642-7.608-5.307-10.844l-.111-.163C15.317 1.461 14.468 0 12.001 0c-2.44 0-3.476 1.695-4.535 3.898l-.081.16c-1.669 3.236-3.421 6.843-5.303 10.847v.053l-.559 1.22c-.21.504-.317.768-.345.847C-.172 20.74 2.611 24 5.98 24c.027 0 .132 0 .265-.027h.372c1.75-.213 3.554-1.325 5.384-3.317 1.829 1.989 3.635 3.104 5.382 3.317h.372c.133.027.239.027.265.027 3.37.003 6.152-3.261 4.802-6.975z"
      />
      <text
        x="30"
        y="19.5"
        fontFamily="var(--font-brand)"
        fontSize="25"
        fontWeight="800"
        letterSpacing="-1.1"
      >
        airbnb
      </text>
    </svg>
  );
}

export const SearchIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <circle cx="13" cy="13" r="8" />
      <path d="m19 19 8 8" />
    </g>
  </Svg>
);

export const GlobeIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <circle cx="16" cy="16" r="13" />
      <path d="M16 3c3.5 3.5 5 8 5 13s-1.5 9.5-5 13c-3.5-3.5-5-8-5-13s1.5-9.5 5-13ZM3.5 12h25M3.5 20h25" />
    </g>
  </Svg>
);

export const MenuIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M4 9h24M4 16h24M4 23h24" />
    </g>
  </Svg>
);

export const UserIcon = (p: IconProps) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" fill="currentColor" width={32} height={32} {...p}>
    <path d="M16 .7C7.56.7.7 7.56.7 16S7.56 31.3 16 31.3 31.3 24.44 31.3 16 24.44.7 16 .7zm0 28c-4.02 0-7.6-1.88-9.93-4.81a12.43 12.43 0 0 1 19.86 0A12.72 12.72 0 0 1 16 28.7zm-4.7-15.2a4.7 4.7 0 1 1 9.4 0 4.7 4.7 0 0 1-9.4 0z" />
  </svg>
);

export const StarIcon = (p: IconProps) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" fill="currentColor" width={12} height={12} {...p}>
    <path d="m15.1 1.6-3.7 7.6-8.3 1.2c-1.5.2-2.1 2.1-1 3.2l6 5.9-1.4 8.3c-.3 1.5 1.3 2.7 2.7 2l7.5-3.9 7.5 3.9c1.3.7 2.9-.4 2.7-2l-1.4-8.3 6-5.9c1.1-1.1.5-3-1-3.2l-8.3-1.2-3.7-7.6c-.7-1.4-2.6-1.4-3.3 0z" />
  </svg>
);

export const HeartIcon = (p: IconProps) => (
  <Svg {...p}>
    <path
      d="M16 28c7.3-4.4 12-9.2 12-14.2 0-3.8-2.9-6.8-6.5-6.8-2.3 0-4.3 1.2-5.5 3-1.2-1.8-3.2-3-5.5-3C6.9 7 4 10 4 13.8 4 18.8 8.7 23.6 16 28Z"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinejoin="round"
    />
  </Svg>
);

export const ShareIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M16 3v18M16 3l-6 6M16 3l6 6" />
      <path d="M7 17v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V17" />
    </g>
  </Svg>
);

export const GridIcon = (p: IconProps) => (
  <Svg {...p}>
    <g fill="currentColor">
      <rect x="3" y="3" width="11" height="11" rx="2" />
      <rect x="18" y="3" width="11" height="11" rx="2" />
      <rect x="3" y="18" width="11" height="11" rx="2" />
      <rect x="18" y="18" width="11" height="11" rx="2" />
    </g>
  </Svg>
);

export const CloseIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M6 6 26 26M26 6 6 26" />
    </g>
  </Svg>
);

export const ChevronLeftIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M20 4 8 16l12 12" />
    </g>
  </Svg>
);

export const ChevronRightIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="m12 4 12 12-12 12" />
    </g>
  </Svg>
);

export const ChevronDownIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="m4 10 12 12 12-12" />
    </g>
  </Svg>
);

/**
 * The grey modern-house-with-a-tree mark Airbnb shows before "Anywhere" in the
 * search pill: shed roof, black flue, red door, porthole window and a leafy tree.
 */
export const HomeSearchLogo = (p: IconProps) => (
  <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" width={28} height={28} {...p}>
    {/* Tree (behind the house) */}
    <rect x="45" y="30" width="6" height="24" rx="1" fill="#7a5c34" />
    <g>
      <circle cx="44" cy="25" r="8" fill="#6ab04a" />
      <circle cx="54" cy="21" r="9" fill="#57a03b" />
      <circle cx="50" cy="14" r="8" fill="#74bd50" />
      <circle cx="59" cy="28" r="7" fill="#57a03b" />
      <circle cx="49" cy="28" r="8" fill="#6ab04a" />
      <circle cx="48" cy="13" r="3" fill="#93d267" />
    </g>

    {/* House facade — shed roof, high on the chimney side */}
    <polygon points="8,20 40,28 40,54 8,54" fill="#d4d4d4" />
    <g stroke="#bdbdbd" strokeWidth="1">
      <path d="M9 35 39 35M9 43 39 43" />
    </g>

    {/* Roof slab, overhanging both eaves */}
    <polygon points="5,15 43,25 43,29 5,19" fill="#4a4a4a" />

    {/* Chimney / flue */}
    <rect x="13" y="3" width="5" height="15" fill="#2b2b2b" />
    <rect x="11" y="1" width="9" height="3.4" rx="1" fill="#1f1f1f" />

    {/* Porthole window */}
    <circle cx="34" cy="30" r="3" fill="#ececec" stroke="#8f8f8f" strokeWidth="1.2" />

    {/* Door */}
    <path
      d="M19 54V39c0-5 10-5 10 0v15Z"
      fill="#ff385c"
    />
    <circle cx="27" cy="46" r="0.9" fill="#ffd1dc" />

    {/* Planters flanking the door */}
    <g>
      <circle cx="13" cy="52" r="2.6" fill="#57a03b" />
      <circle cx="15.5" cy="51" r="2" fill="#6ab04a" />
      <circle cx="34" cy="52" r="2.6" fill="#57a03b" />
      <circle cx="36.5" cy="51" r="2" fill="#6ab04a" />
    </g>
  </svg>
);

export const FlagIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M7 29V4M7 5h16l-3 6 3 6H7" />
    </g>
  </Svg>
);

/**
 * One laurel branch curving inward, with leaves along it. Mirror horizontally
 * (`-scale-x-100`) for the matching right branch, as Airbnb frames its rating.
 */
export const LaurelIcon = (p: IconProps) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" fill="currentColor" width={32} height={32} {...p}>
    {/* Stem */}
    <path
      d="M25 31c-9-3-15-11-14-22"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
    />
    {/* Leaves, tip to base */}
    <g>
      <ellipse cx="11.6" cy="6" rx="3.4" ry="1.7" transform="rotate(-68 11.6 6)" />
      <ellipse cx="11.7" cy="11.4" rx="3.7" ry="1.8" transform="rotate(-55 11.7 11.4)" />
      <ellipse cx="13.2" cy="16.6" rx="3.9" ry="1.9" transform="rotate(-42 13.2 16.6)" />
      <ellipse cx="16" cy="21.4" rx="4" ry="1.9" transform="rotate(-30 16 21.4)" />
      <ellipse cx="19.6" cy="25.4" rx="4" ry="1.9" transform="rotate(-18 19.6 25.4)" />
      <ellipse cx="23.6" cy="28.4" rx="3.7" ry="1.8" transform="rotate(-8 23.6 28.4)" />
    </g>
  </svg>
);

/* ---------- Review category icons ---------- */

export const CleanlinessIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M10 12 8 3h6l-2 9M9 12h6v3a3 3 0 0 1-6 0v-3ZM12 18v6M9 24h6" />
    </g>
  </Svg>
);

export const AccuracyIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M16 3l3 3 4-1 1 4 3 3-3 3 1 4-4 1-3 3-3-3-4 1-1-4-3-3 3-3-1-4 4 1 3-3ZM12 16l3 3 5-6" />
    </g>
  </Svg>
);

export const CheckinIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <circle cx="11" cy="11" r="6" />
      <path d="m15 15 12 12M23 27l4-4M20 24l3 3" />
    </g>
  </Svg>
);

export const CommunicationIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M4 7a2 2 0 0 1 2-2h20a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H12l-6 5v-5H6a2 2 0 0 1-2-2V7Z" />
    </g>
  </Svg>
);

export const LocationCategoryIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M5 28V9l11-6 11 6v19M5 28h22M11 28v-8h10v8M11 13h2M19 13h2" />
    </g>
  </Svg>
);

export const ValueIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M4 4h11l13 13-11 11L4 15V4Z" />
      <circle cx="10" cy="10" r="2" fill="currentColor" stroke="none" />
    </g>
  </Svg>
);

export const SofaIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M6 14v-3a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v3M4 14a3 3 0 0 1 3 3v4h18v-4a3 3 0 0 1 3-3 3 3 0 0 1 0 6v5H4v-5a3 3 0 0 1 0-6ZM7 26v2M25 26v2" />
    </g>
  </Svg>
);

export const ConditionIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M16 3l3 3 4-1 1 4 3 3-3 3 1 4-4 1-3 3-3-3-4 1-1-4-3-3 3-3-1-4 4 1 3-3Z" />
      <path d="M16 11v6M16 21v.01" />
    </g>
  </Svg>
);

export const HospitalityIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M5 28V6a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v22M5 28h22M12 10h8M12 15h8M12 20h8M14 28v-4h4v4" />
    </g>
  </Svg>
);

export const AmenitiesIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M4 20a12 12 0 0 1 24 0M16 8v12M16 20l6 6M16 20l-6 6" />
    </g>
  </Svg>
);

export const HomeMarkerIcon = (p: IconProps) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" fill="none" width={20} height={20} {...p}>
    <path d="M6 15 16 7l10 8v10a1 1 0 0 1-1 1h-6v-6h-6v6H7a1 1 0 0 1-1-1V15Z" fill="#fff" />
  </svg>
);

/* ---------- Things to know icons ---------- */

export const ClockIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <circle cx="16" cy="16" r="13" />
      <path d="M16 8v8l6 3" />
    </g>
  </Svg>
);

export const ShieldIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M16 3 5 7v8c0 7 4.5 11.8 11 14 6.5-2.2 11-7 11-14V7l-11-4Z" />
    </g>
  </Svg>
);

export const CancelIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <rect x="4" y="6" width="24" height="23" rx="2" />
      <path d="M4 13h24M10 3v6M22 3v6M12 20l8 0M14 17l4 6M18 17l-4 6" />
    </g>
  </Svg>
);

/* ---------- Social icons ---------- */

export const FacebookIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor" width={18} height={18} {...p}>
    <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z" />
  </svg>
);

export const TwitterXIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor" width={16} height={16} {...p}>
    <path d="M18.9 1.5h3.68l-8.04 9.19L24 22.5h-7.41l-5.8-7.58-6.64 7.58H.46l8.6-9.83L0 1.5h7.6l5.24 6.93L18.9 1.5Zm-1.29 18.8h2.04L6.48 3.6H4.3l13.31 16.7Z" />
  </svg>
);

export const InstagramIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor" width={18} height={18} {...p}>
    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 1.44c-3.14 0-3.51.01-4.75.07-1.15.05-1.77.24-2.19.4-.55.22-.94.47-1.35.88-.41.41-.66.8-.88 1.35-.16.42-.35 1.04-.4 2.19-.06 1.24-.07 1.61-.07 4.75s.01 3.51.07 4.75c.05 1.15.24 1.77.4 2.19.22.55.47.94.88 1.35.41.41.8.66 1.35.88.42.16 1.04.35 2.19.4 1.24.06 1.61.07 4.75.07s3.51-.01 4.75-.07c1.15-.05 1.77-.24 2.19-.4.55-.22.94-.47 1.35-.88.41-.41.66-.8.88-1.35.16-.42.35-1.04.4-2.19.06-1.24.07-1.61.07-4.75s-.01-3.51-.07-4.75c-.05-1.15-.24-1.77-.4-2.19a3.6 3.6 0 0 0-.88-1.35 3.6 3.6 0 0 0-1.35-.88c-.42-.16-1.04-.35-2.19-.4-1.24-.06-1.61-.07-4.75-.07Zm0 2.45a5.79 5.79 0 1 0 0 11.58 5.79 5.79 0 0 0 0-11.58Zm0 9.55a3.76 3.76 0 1 1 0-7.52 3.76 3.76 0 0 1 0 7.52Zm7.37-9.71a1.35 1.35 0 1 1-2.7 0 1.35 1.35 0 0 1 2.7 0Z" />
  </svg>
);

export const MedalIcon = (p: IconProps) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" fill="currentColor" width={20} height={20} {...p}>
    <path d="M16 2c-1.1 0-2.1.5-2.8 1.3l-1.4 1.6-2.1-.3a3.8 3.8 0 0 0-4.3 3.6l-.1 2.1-1.8 1.1a3.8 3.8 0 0 0-1.3 5.2l1 1.8-1 1.8a3.8 3.8 0 0 0 1.3 5.2l1.8 1.1.1 2.1a3.8 3.8 0 0 0 4.3 3.6l2.1-.3 1.4 1.6a3.8 3.8 0 0 0 5.6 0l1.4-1.6 2.1.3a3.8 3.8 0 0 0 4.3-3.6l.1-2.1 1.8-1.1a3.8 3.8 0 0 0 1.3-5.2l-1-1.8 1-1.8a3.8 3.8 0 0 0-1.3-5.2l-1.8-1.1-.1-2.1a3.8 3.8 0 0 0-4.3-3.6l-2.1.3-1.4-1.6A3.8 3.8 0 0 0 16 2Zm-2.4 18.6-4.2-4.2 1.7-1.7 2.5 2.5 6.3-6.3 1.7 1.7-8 8Z" />
  </svg>
);

/* ---------- Highlight icons ---------- */

export const HomeIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M3 14 16 4l13 10v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V14Z" />
    </g>
  </Svg>
);

export const SparkleIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M16 3v8M16 21v8M3 16h8M21 16h8M7 7l5 5M20 20l5 5M25 7l-5 5M12 20l-5 5" />
    </g>
  </Svg>
);

export const CalendarIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <rect x="4" y="6" width="24" height="23" rx="2" />
      <path d="M4 13h24M10 3v6M22 3v6" />
    </g>
  </Svg>
);

/* ---------- Amenity icons ---------- */

export const WifiIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M2 11a20 20 0 0 1 28 0M7 17a12 12 0 0 1 18 0M12 23a5 5 0 0 1 8 0" />
      <circle cx="16" cy="27" r="1.5" fill="currentColor" />
    </g>
  </Svg>
);

export const KitchenIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M8 3v12a3 3 0 0 0 6 0V3M11 15v14M22 3c-2 0-3 3-3 7s1 5 3 5 3-1 3-5-1-7-3-7ZM22 15v14" />
    </g>
  </Svg>
);

export const ParkingIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <rect x="4" y="4" width="24" height="24" rx="4" />
      <path d="M13 23V10h4a4 4 0 0 1 0 8h-4" />
    </g>
  </Svg>
);

export const PoolIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M2 24c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M10 22V7a4 4 0 0 1 8 0M10 13h8M22 22V7" />
    </g>
  </Svg>
);

export const AcIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <rect x="3" y="6" width="26" height="12" rx="3" />
      <path d="M8 22v3M16 22v4M24 22v3" />
    </g>
  </Svg>
);

export const TvIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <rect x="3" y="5" width="26" height="18" rx="2" />
      <path d="M11 28h10" />
    </g>
  </Svg>
);

export const WasherIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <rect x="5" y="3" width="22" height="26" rx="3" />
      <circle cx="16" cy="19" r="6" />
      <path d="M10 8h3" />
    </g>
  </Svg>
);

export const WorkspaceIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <rect x="4" y="6" width="24" height="15" rx="2" />
      <path d="M10 27h12M16 21v6" />
    </g>
  </Svg>
);

export const JacuzziIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M3 16h26v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6v-5Z" />
      <path d="M8 16V7a3 3 0 0 1 6 0M22 6v.01M26 9v.01M22 12v.01" />
    </g>
  </Svg>
);

export const ElevatorIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <rect x="6" y="3" width="20" height="26" rx="2" />
      <path d="M16 3v26M11 13l-2 3h4l-2-3ZM21 19l2-3h-4l2 3Z" />
    </g>
  </Svg>
);

export const CoAlarmIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <circle cx="16" cy="16" r="13" />
      <path d="M9 15a3 3 0 0 1 6 0M17 15a3 3 0 0 1 6 0M9 19h14" />
    </g>
  </Svg>
);

export const SmokeAlarmIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <circle cx="16" cy="16" r="13" />
      <circle cx="16" cy="16" r="3" />
      <path d="M16 3v3M16 26v3M3 16h3M26 16h3" />
    </g>
  </Svg>
);

export const BedIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M3 8v18M29 26V16a3 3 0 0 0-3-3H12v6M3 19h26M3 26h26M6 13V9a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v4" />
    </g>
  </Svg>
);

export const CakeIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M5 28V17a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v11M4 28h24M5 21h22M16 14V9M16 6v.01" />
    </g>
  </Svg>
);

export const SchoolIcon = (p: IconProps) => (
  <Svg {...p}>
    <g {...stroke}>
      <path d="M16 5 2 12l14 7 14-7-14-7ZM8 15v7c0 1.5 3.6 3 8 3s8-1.5 8-3v-7M28 12v7" />
    </g>
  </Svg>
);

export const PriceTagIcon = (p: IconProps) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" width={16} height={16} {...p}>
    <path
      d="M4 4h11l13 13a2 2 0 0 1 0 2.8l-8.2 8.2a2 2 0 0 1-2.8 0L4 15V4Z"
      fill="currentColor"
    />
    <circle cx="10.5" cy="10.5" r="2.2" fill="#ffffff" />
  </svg>
);

/** Maps the string keys used in listing data to components. */
export const amenityIcons = {
  wifi: WifiIcon,
  kitchen: KitchenIcon,
  parking: ParkingIcon,
  pool: PoolIcon,
  ac: AcIcon,
  tv: TvIcon,
  washer: WasherIcon,
  workspace: WorkspaceIcon,
  jacuzzi: JacuzziIcon,
  elevator: ElevatorIcon,
  co: CoAlarmIcon,
  smoke: SmokeAlarmIcon,
} as const;

/** Icons for the "Where you'll sleep" cards. */
export const sleepingIcons = {
  bed: BedIcon,
  sofa: SofaIcon,
} as const;

/** Icons for the host facts under the Meet-your-host card. */
export const hostFactIcons = {
  cake: CakeIcon,
  school: SchoolIcon,
} as const;

export const highlightIcons = {
  home: HomeIcon,
  sparkle: SparkleIcon,
  calendar: CalendarIcon,
} as const;

/** Icons for the six rated review categories. */
export const categoryIcons = {
  cleanliness: CleanlinessIcon,
  accuracy: AccuracyIcon,
  checkin: CheckinIcon,
  communication: CommunicationIcon,
  location: LocationCategoryIcon,
  value: ValueIcon,
} as const;

/** Icons for the review topic chips. */
export const reviewTagIcons = {
  sofa: SofaIcon,
  accuracy: AccuracyIcon,
  jacuzzi: JacuzziIcon,
  condition: ConditionIcon,
  hospitality: HospitalityIcon,
  cleanliness: CleanlinessIcon,
  amenities: AmenitiesIcon,
  checkin: CheckinIcon,
} as const;

/** Icons for the "Things to know" columns. */
export const thingsToKnowIcons = {
  clock: ClockIcon,
  shield: ShieldIcon,
  cancel: CancelIcon,
} as const;
