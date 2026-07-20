export type Photo = {
  id: string;
  src: string;
  alt: string;
  /** Photo-tour section this photo belongs to. */
  room: string;
};

export type Room = {
  name: string;
  /** Amenity line shown under the room heading in the photo tour. */
  caption: string;
  photos: Photo[];
};

/**
 * Photo tour sections, in the order Airbnb renders them. The flat `photos`
 * array below is derived from this so the gallery, tour and lightbox all
 * share one source of truth and one stable index space.
 */
export const rooms: Room[] = [
  {
    name: "Living room 1",
    caption: "Sofa · Air conditioning · Ceiling fan · TV",
    photos: [
      { id: "lr1", src: "/images/living-room-1.jpg", alt: "Living room with a warm orange sofa, patterned rug and framed art", room: "Living room 1" },
      { id: "lr2", src: "/images/living-room-2.jpg", alt: "Living room seating area with soft lighting and cushions", room: "Living room 1" },
    ],
  },
  {
    name: "Living room 2",
    caption: "Sofa · Ceiling fan · TV · Dining table",
    photos: [
      { id: "lr3", src: "/images/living-room-3.jpg", alt: "Second living space with armchairs facing a low coffee table", room: "Living room 2" },
      { id: "lr4", src: "/images/living-room-4.jpg", alt: "Lounge corner with large windows and plants", room: "Living room 2" },
      { id: "dn1", src: "/images/dining-1.jpg", alt: "Dining table set for four beside the living area", room: "Living room 2" },
    ],
  },
  {
    name: "Bedroom",
    caption: "1 king bed · Air conditioning · Wardrobe · Blackout curtains",
    photos: [
      { id: "bd1", src: "/images/bedroom-1.jpg", alt: "Bedroom with a king bed, side lamps and neutral linens", room: "Bedroom" },
      { id: "bd2", src: "/images/bedroom-2.jpg", alt: "Bedroom viewed from the doorway with morning light", room: "Bedroom" },
      { id: "bd3", src: "/images/bedroom-3.jpg", alt: "Bed with layered pillows against a textured headboard", room: "Bedroom" },
      { id: "bd4", src: "/images/bedroom-4.jpg", alt: "Corner of the bedroom with a reading chair and lamp", room: "Bedroom" },
    ],
  },
  {
    name: "Full bathroom",
    caption: "Bathtub · Hot water · Shampoo · Hair dryer",
    photos: [
      { id: "ba1", src: "/images/bathroom-1.jpg", alt: "Bathroom with a freestanding tub and large mirror", room: "Full bathroom" },
      { id: "ba2", src: "/images/bathroom-2.jpg", alt: "Walk-in shower with tiled walls and rainfall head", room: "Full bathroom" },
    ],
  },
  {
    name: "Kitchenette",
    caption: "Refrigerator · Microwave · Cooking basics · Kettle",
    photos: [
      { id: "kt1", src: "/images/kitchen-1.jpg", alt: "Compact kitchen with white cabinets and a breakfast counter", room: "Kitchenette" },
      { id: "kt2", src: "/images/kitchen-2.jpg", alt: "Kitchen counter with appliances and open shelving", room: "Kitchenette" },
    ],
  },
  {
    name: "Foyer",
    caption: "Entrance · Luggage drop-off allowed",
    photos: [
      { id: "fy1", src: "/images/foyer-1.jpg", alt: "Entryway with a console table and mirror", room: "Foyer" },
      { id: "fy2", src: "/images/foyer-2.jpg", alt: "Hallway leading into the apartment", room: "Foyer" },
    ],
  },
  {
    name: "Exterior",
    caption: "Building exterior · Free parking on premises",
    photos: [
      { id: "ex1", src: "/images/exterior-1.jpg", alt: "Apartment building exterior seen from the street", room: "Exterior" },
      { id: "ex2", src: "/images/exterior-2.jpg", alt: "Balcony view from the apartment", room: "Exterior" },
      { id: "ex3", src: "/images/exterior-3.jpg", alt: "Landscaped path leading to the building entrance", room: "Exterior" },
    ],
  },
  {
    name: "Pool",
    caption: "Shared outdoor pool · Open specific hours",
    photos: [
      { id: "pl1", src: "/images/pool-1.jpg", alt: "Shared swimming pool surrounded by loungers", room: "Pool" },
      { id: "pl2", src: "/images/pool-2.jpg", alt: "Pool deck at golden hour", room: "Pool" },
    ],
  },
];

/** Flat, index-stable list used by the hero grid and the lightbox. */
export const photos: Photo[] = rooms.flatMap((room) => room.photos);

/** Index of each photo in the flat list, keyed by id — lets the tour open the
 *  lightbox at the right slide without re-deriving positions. */
export const photoIndexById = new Map(photos.map((p, i) => [p.id, i]));

export const listing = {
  title: "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10",
  type: "Entire serviced apartment in Candolim, India",
  occupancy: "6 guests · 1 bedroom · 1 bed · 1 bathroom",
  rating: 4.95,
  reviewCount: 19,
  isGuestFavourite: true,
  guestFavouriteBlurb: "One of the most loved homes on Airbnb, according to guests",
  guestFavouriteReason:
    "This home is a guest favourite based on ratings, reviews and reliability",

  price: {
    total: "₹28,499",
    nights: 5,
    perNight: "₹9,500",
    checkIn: "10/18/2026",
    checkOut: "10/23/2026",
    guests: "2 guests",
    freeCancellationBefore: "17 October",
  },

  /** Inline availability calendar under "What this place offers". */
  stay: {
    place: "Candolim",
    nights: 5,
    rangeLabel: "18 Oct 2026 - 23 Oct 2026",
    /** Selected check-in / check-out, [year, monthIndex, day]. */
    checkIn: [2026, 9, 18] as [number, number, number],
    checkOut: [2026, 9, 23] as [number, number, number],
    /** Two months rendered side by side. monthIndex is 0-based. */
    months: [
      { year: 2026, month: 9 },
      { year: 2026, month: 10 },
    ] as { year: number; month: number }[],
  },

  promo: {
    headline: "Get 15% off your next stay",
    sub: "Terms apply",
    cta: "Claim",
  },

  host: {
    name: "Mirashya",
    fullName: "Mirashya Homes",
    avatar: "/images/people/host.jpg",
    isSuperhost: true,
    yearsHosting: 2,
    reviews: 1463,
    rating: 4.68,
    responseRate: "100%",
    responseTime: "within an hour",
    facts: [
      { icon: "cake" as const, text: "Born in the 80s" },
      { icon: "school" as const, text: "Where I went to school: NICMAR GOA" },
    ],
    coHosts: [
      { name: "Sharath", avatar: "/images/people/sharath.jpg" },
      { name: "Simran", avatar: "/images/people/simran.jpg" },
      { name: "Shruti", avatar: "/images/people/shruti.jpg" },
      { name: "Aman Dev Pahwa", avatar: "/images/people/aman.jpg" },
      { name: "Pallavi", avatar: "/images/people/pallavi.jpg" },
      { name: "Amaira", avatar: "/images/people/amaira.jpg" },
      { name: "Maria Karen Priyanka", avatar: "/images/people/maria.jpg" },
      { name: "Sanyukta", avatar: "/images/people/sanyukta.jpg" },
    ],
  },

  highlights: [
    {
      icon: "home" as const,
      title: "Entire home",
      body: "You'll have the serviced apartment to yourself.",
    },
    {
      icon: "sparkle" as const,
      title: "Enhanced Clean",
      body: "This host committed to Airbnb's 5-step enhanced cleaning process.",
    },
    {
      icon: "calendar" as const,
      title: "Free cancellation for 48 hours",
      body: "Get a full refund if you change your mind.",
    },
  ],

  description:
    "Unwind in a romantic 1BHK apartment with a private jacuzzi, minutes from Candolim beach. The space is bright and freshly furnished, with a king bed, a full kitchenette and a shared pool downstairs. Perfect for couples and small groups looking for a quiet base with easy access to Goa's north-coast beaches, cafés and nightlife.",

  /** Sleeping arrangements shown in the "Where you'll sleep" section. */
  sleeping: [
    {
      name: "Bedroom",
      detail: "1 king bed",
      icon: "bed" as const,
      image: "/images/bedroom-1.jpg",
    },
    {
      name: "Living room",
      detail: "1 sofa bed",
      icon: "sofa" as const,
      image: "/images/living-room-1.jpg",
    },
  ],

  amenities: [
    { icon: "wifi" as const, label: "Wifi" },
    { icon: "kitchen" as const, label: "Kitchen" },
    { icon: "parking" as const, label: "Free parking on premises" },
    { icon: "pool" as const, label: "Shared pool" },
    { icon: "ac" as const, label: "Air conditioning" },
    { icon: "tv" as const, label: "TV with standard cable" },
    { icon: "washer" as const, label: "Washing machine" },
    { icon: "workspace" as const, label: "Dedicated workspace" },
    { icon: "jacuzzi" as const, label: "Private jacuzzi" },
    { icon: "elevator" as const, label: "Elevator" },
    // Airbnb lists a few safety items as *not* available, struck through.
    { icon: "co" as const, label: "Carbon monoxide alarm", unavailable: true },
    { icon: "smoke" as const, label: "Smoke alarm", unavailable: true },
  ],

  ratingBreakdown: [
    { label: "Cleanliness", value: 5.0, icon: "cleanliness" as const },
    { label: "Accuracy", value: 5.0, icon: "accuracy" as const },
    { label: "Check-in", value: 5.0, icon: "checkin" as const },
    { label: "Communication", value: 5.0, icon: "communication" as const },
    { label: "Location", value: 4.8, icon: "location" as const },
    { label: "Value", value: 4.8, icon: "value" as const },
  ],

  /** Distribution of star ratings, 5 → 1, as fractions of the tallest bar. */
  ratingHistogram: [
    { stars: 5, fraction: 1 },
    { stars: 4, fraction: 0.08 },
    { stars: 3, fraction: 0 },
    { stars: 2, fraction: 0 },
    { stars: 1, fraction: 0 },
  ],

  /** Topic chips summarising what guests mention most. */
  reviewTags: [
    { label: "Comfort", count: 6, icon: "sofa" as const },
    { label: "Accuracy", count: 5, icon: "accuracy" as const },
    { label: "Hot tub", count: 5, icon: "jacuzzi" as const },
    { label: "Condition", count: 4, icon: "condition" as const },
    { label: "Hospitality", count: 8, icon: "hospitality" as const },
    { label: "Cleanliness", count: 4, icon: "cleanliness" as const },
    { label: "Amenities", count: 2, icon: "amenities" as const },
    { label: "Check-in", count: 5, icon: "checkin" as const },
  ],

  reviews: [
    {
      id: "r1",
      name: "Aditi",
      location: "Mumbai, India",
      date: "2 weeks ago",
      avatar: "/images/people/aditi.jpg",
      body: "Absolutely loved the stay. The jacuzzi was spotless and the apartment was exactly as pictured. Mirashya was quick to respond and even arranged an early check-in for us.",
    },
    {
      id: "r2",
      name: "Rahul",
      location: "Bengaluru, India",
      date: "3 weeks ago",
      avatar: "/images/people/rahul.jpg",
      body: "Great location — a short walk to Candolim beach and plenty of cafés nearby. The bed was very comfortable and the AC worked perfectly through a hot week.",
    },
    {
      id: "r3",
      name: "Sofia",
      location: "Lisbon, Portugal",
      date: "last month",
      avatar: "/images/people/sofia.jpg",
      body: "A lovely, quiet base for our trip to North Goa. The kitchenette had everything we needed and the shared pool was rarely busy. Would happily book again.",
    },
    {
      id: "r4",
      name: "Daniel",
      location: "Berlin, Germany",
      date: "last month",
      avatar: "/images/people/daniel.jpg",
      body: "Check-in was seamless and the place is genuinely as romantic as the listing suggests. Only small note: the lift can be slow at peak times, but that's a building thing.",
    },
    {
      id: "r5",
      name: "Meera",
      location: "Pune, India",
      date: "2 months ago",
      avatar: "/images/people/meera.jpg",
      body: "Spotlessly clean and beautifully styled. We spent most evenings on the balcony. Mirashya shared a great list of local restaurants which made the trip.",
    },
    {
      id: "r6",
      name: "James",
      location: "London, United Kingdom",
      date: "2 months ago",
      avatar: "/images/people/james.jpg",
      body: "Exactly what we wanted for a relaxed week. Good wifi, strong AC, and the jacuzzi is a real highlight. Parking on site made getting around easy.",
    },
  ],

  location: {
    area: "Candolim, Goa, India",
    blurb:
      "A five-minute drive from Candolim beach, with restaurants, ATMs and pharmacies within walking distance. Calangute and Baga are a short ride north.",
    neighbourhood:
      "Located in the heart of Candolim, Amor de Goa offers a peaceful stay with easy access to beaches, cafés and popular attractions. Quiet residential lanes surround the property, yet the buzz of North Goa's nightlife and markets is only a short drive away.",
  },

  thingsToKnow: {
    houseRules: {
      icon: "clock" as const,
      title: "House rules",
      items: [
        "Check-in after 2:00 pm",
        "Checkout before 11:00 am",
        "3 guests maximum",
      ],
    },
    safety: {
      icon: "shield" as const,
      title: "Safety & property",
      items: [
        "Carbon monoxide alarm not reported",
        "Smoke alarm not reported",
        "Exterior security cameras on property",
      ],
    },
    cancellation: {
      icon: "cancel" as const,
      title: "Cancellation policy",
      items: [
        "Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.",
        "Review this host's full policy for details.",
      ],
    },
  },

  nearbyStays: [
    {
      id: "n1",
      title: "Beautiful Studio with a view to die for",
      price: "₹23,600",
      rating: 4.91,
      image: "/images/exterior-2.jpg",
    },
    {
      id: "n2",
      title: "NAQAB - 1bhk with private pool",
      price: "₹42,218",
      rating: 4.95,
      image: "/images/pool-1.jpg",
    },
    {
      id: "n3",
      title: "Greentique Luxury Flat with plunge pool, Calangute",
      price: "₹44,506",
      rating: 4.94,
      image: "/images/living-room-3.jpg",
    },
    {
      id: "n4",
      title: "The Tropical Studio | 5 mins to Beach",
      price: "₹22,824",
      rating: 4.96,
      image: "/images/bedroom-2.jpg",
    },
    {
      id: "n5",
      title: "Luxury Casa Bella 1BHK with plunge pool, Calangute",
      price: "₹39,942",
      rating: 4.95,
      image: "/images/living-room-1.jpg",
    },
  ],
} as const;
