import type { ProgramCardProps } from "./ProgramCard";
import type { SpotlightCardProps } from "./ProgramSpotlightCard";

export type PlanFeature = {
  /** Keys into PLAN_ICONS in PlanDetails. */
  icon: "unlimited" | "credits" | "workout" | "athome";
  title: string;
  detail: string;
};

export type ProgramReview = {
  body: string;
  /** Omitted while the copy is outstanding, so the card renders as a plain
      placeholder rather than an unattributed quote. */
  author?: {
    /** Figma masks these, e.g. "S***d* Sh****". */
    name: string;
    when: string;
    rating: string;
  };
};

/**
 * One selectable plan length — Figma Sep26, node 1417:11978.
 *
 * `months` drives both labels, because the design writes them differently in
 * the two places: the sheet row reads "3 months", the pill "3 Months".
 * `price` is the figure that row shows and the one the buy bar switches to.
 */
export type PlanDuration = { months: number; price: string };

export type ProgramDetails = {
  /** Top bar title, e.g. "Cultfit Pass Pro" — shorter than the page heading
      and distinct from the card's name. */
  headerTitle: string;
  /** Page heading, e.g. "Cultfit Pass Pro+ Onepass". */
  title: string;
  /** Sits under the heading in its own line, e.g. "12 Months". Used when the
      programme has no choice of length; otherwise the duration pill replaces
      it and `durations` is what gets drawn. */
  duration: string;
  /** Two or more entries turn the duration line into the pill-and-sheet
      picker. One or none leaves `duration` as plain text. */
  durations?: PlanDuration[];
  banner: { src: string; alt: string };
  /** The 1280 banner, a different composition rather than a larger
      crop of `banner`. Absent until that frame is exported. */
  bannerWeb?: { src: string; alt: string };
  features: PlanFeature[];
  terms: string[];
  bill: { lines: { label: string; amount: string }[]; total: string } | null;
  reviews: ProgramReview[];
  /** Sticky buy bar: one figure under a "Total Amount" label. */
  buy: { total: string } | null;
};

export type Program = {
  slug: string;
  /** The slug is supplied by the list from the Program itself, so the card
      entries below do not repeat it. */
  card: Omit<ProgramCardProps, "slug">;
  /** The Sep26 Spotlight card. Where a programme carries one, Featured
      Programs draws it instead of `card`. The All Programs page still draws
      `card`, because only the landing page was asked for — remove that
      distinction by having both lists check this field. */
  spotlight?: Omit<SpotlightCardProps, "slug">;
  details: ProgramDetails;
};

/**
 * Figma specifies the details page (1050:14678) for Cult Pro only. The other
 * two carry their real banner, title and card pricing; their plan features,
 * terms, bill breakdown and reviews are empty pending real copy, and the page
 * renders only the sections that have content rather than inventing any.
 */
export const PROGRAMS: Program[] = [
  {
    slug: "cult-pro",
    card: {
      banner: {
        src: "/programs/banner-cult-pro.webp",
        alt: "By partner cult.fit Pro",
      },
      offer: { was: "₹14,092", now: "₹9,297" },
      highlight: {
        label: "Most Popular",
        detail: "Bought by 8K+ people last month",
        tone: "purple",
      },
      name: "Cult Pro + OnePass",
      duration: "12 months",
      price: "₹9,297",
    },
    details: {
      headerTitle: "Cultfit Pass Pro",
      title: "Cultfit Pass Pro+ Onepass",
      duration: "12 Months",
      banner: {
        src: "/programs/details-cult-pro.webp",
        alt: "By partner cult.fit Pro",
      },
      bannerWeb: {
        src: "/programs/details-cult-pro-web.webp",
        alt: "By partner cult.fit Pro",
      },
      features: [
        { icon: "unlimited", title: "Unlimited Access", detail: "to all PRO gyms" },
        {
          icon: "credits",
          title: "Free Credits",
          detail: "to access ELITE gyms and group classes",
        },
        {
          icon: "workout",
          title: "Smart Workout Plan",
          detail: "customized for your fitness goals",
        },
        {
          icon: "athome",
          title: "At-home Live Workout",
          detail: "track your calorie burn and more",
        },
      ],
      terms: [
        "Membership are non-refundable and non-transferable.",
        "The package will be activated within 3-5 working days.",
        "Payments once made are non-refundable.",
      ],
      // The updated page settles the pricing that used to disagree across
      // three places: the card, this bill and the buy bar all read ₹9,297.
      // The Taxes line is gone with it — MediBuddy Price is now the total.
      bill: {
        lines: [
          { label: "Original Price", amount: "10,000" },
          { label: "MediBuddy Price", amount: "9,297" },
        ],
        total: "9,297",
      },
      // PLACEHOLDER. The first entry is Figma's literal copy, but it
      // describes a doctor consultation, not a gym plan — it has clearly
      // been pasted in from another MediBuddy surface. The rest carry no
      // author for the same reason the landing page's do not: an invented
      // testimonial attributed to an invented person is a false claim, not
      // a placeholder. Figma's four pagination dots set the count.
      reviews: [
        {
          body:
            "The doctor is reserved won't explain the issue unless you ask it clearly. The best part that I liked is he does not mislead or misdirect, I already did extensii...",
          author: {
            name: "S***d* Sh****",
            when: "Few days ago",
            rating: "Good",
          },
        },
        { body: "[Review copy pending]" },
        { body: "[Review copy pending]" },
        { body: "[Review copy pending]" },
      ],
      buy: { total: "9,297" },
    },
  },
  {
    slug: "fitpass",
    card: {
      banner: { src: "/programs/banner-fitpass.webp", alt: "By partner FITPASS" },
      offer: { was: "₹20,949", now: "₹9999*", period: "/year" },
      highlight: {
        label: "Cost Effective",
        detail: "Bought by 3K+ people last month",
        tone: "orange",
      },
      name: "FITPASS",
      duration: "12 months",
      price: "₹10,724",
    },
    /* Figma Sep26, node 1398:20903. The three figures are consistent for the
       first time here — 20,949 - 10,724 = 10,225 — which settles the ₹9999*
       the old banner line carried and the Sep26 card drops. */
    spotlight: {
      media: {
        src: "/programs/spotlight-fitpass.webp",
        alt: "Two people training on mats in a gym",
      },
      tag: "BESTSELLER",
      name: "FITPASS",
      duration: "12 months",
      price: {
        mrp: "₹20,949",
        save: "Save ₹10,225",
        now: "₹10,724",
        period: "/year",
      },
    },
    /* ----------------------------------------------------------------
       PLACEHOLDER, by instruction. Everything below is transcribed from
       Figma Sep26 node 1398:21109, and the design itself is filled with
       stand-in copy — the plan features and terms are Cult Pro's, left in
       place while the page was laid out. Real values come from the
       backend; this object is the seam to replace when they do, since
       findProgram() is the only thing the page reads.

       Two tells that it is stand-in data, both carried verbatim rather
       than quietly corrected:
         * the bill's "Original Price" (10,000) is LOWER than the
           "MediBuddy Price" (10,724), so the discount reads backwards;
         * the plan features describe cult.fit's PRO and ELITE gyms.
       ---------------------------------------------------------------- */
    details: {
      headerTitle: "FitPass",
      title: "FitPass",
      duration: "12 months",
      /* PRICES ARE NOT REAL. Figma's sheet (1417:11978) lists 3/6/9/12
         months and prints the SAME figure against all four — it is drawn
         with one placeholder repeated, not with per-length pricing. The
         lengths below are the design's; the price is FITPASS's own ₹10,724,
         repeated the same way rather than invented as a discount curve.
         Replace all four the moment real pricing exists: until then the
         picker changes the label and nothing else. */
      durations: [
        { months: 3, price: "10,724" },
        { months: 6, price: "10,724" },
        { months: 9, price: "10,724" },
        { months: 12, price: "10,724" },
      ],
      banner: { src: "/programs/details-fitpass.webp", alt: "By partner FITPASS" },
      bannerWeb: {
        src: "/programs/details-fitpass-web.webp",
        alt: "By partner FITPASS",
      },
      features: [
        { icon: "unlimited", title: "Unlimited Access", detail: "to all PRO gyms" },
        {
          icon: "credits",
          title: "Free Credits",
          detail: "to access ELITE gyms and group classes",
        },
        {
          icon: "workout",
          title: "Smart Workout Plan",
          detail: "customized for your fitness goals",
        },
        {
          icon: "athome",
          title: "At-home Live Workout",
          detail: "track your calorie burn and more",
        },
      ],
      terms: [
        "Membership are non-refundable and non-transferable.",
        "The package will be activated within 3-5 working days.",
        "Payments once made are non-refundable.",
      ],
      bill: {
        lines: [
          { label: "Original Price (with GST)", amount: "10,000" },
          { label: "MediBuddy Price (with GST)", amount: "10,724" },
        ],
        total: "10,724",
      },
      reviews: [],
      buy: { total: "10,724" },
    },
  },
  {
    slug: "cult-elite",
    card: {
      banner: {
        src: "/programs/banner-cult-elite.webp",
        alt: "By partner cult.fit Elite",
      },
      offer: { was: "₹14,092", now: "₹9,297" },
      name: "Cult Elite",
      duration: "12 months",
      /* Sep26 brings this into line with the banner's own offer line, which
         has always read ₹9,297; it used to say ₹15,225. */
      price: "₹9,297",
    },
    details: {
      headerTitle: "Cult Elite",
      title: "Cult Elite",
      duration: "12 Months",
      banner: {
        src: "/programs/details-cult-elite.webp",
        alt: "By partner cult.fit Elite",
      },
      features: [],
      terms: [],
      bill: null,
      reviews: [],
      // As above: the card's own price, pending a real bill breakdown.
      buy: { total: "9,297" },
    },
  },
];

/**
 * What the landing page draws, Sep26 node 1398:19477.
 *
 * The homepage no longer lists every programme: one is spotlit, the rest sit
 * under "Other Programs", and Cult Pro is not drawn at all. It stays in
 * PROGRAMS because /programs and /programs/cult-pro still serve it — the
 * design drops it from the landing page, not from the catalogue.
 */
export const HOME_FEATURED = "fitpass";
export const HOME_OTHER = ["cult-elite"];

export function findProgram(slug: string) {
  return PROGRAMS.find((p) => p.slug === slug);
}

/**
 * PLACEHOLDER. Two stand-in cards that fill Other Programs on the homepage
 * until real cards come from the backend. They reuse Cult Elite's card and
 * banner, and Buy Now leads to Cult Elite's page. They are not in PROGRAMS,
 * so /programs and the details pages are unaffected.
 */
const placeholderSource = findProgram("cult-elite");
export const HOME_PLACEHOLDERS = placeholderSource
  ? [1, 2].map((n) => ({
      key: `placeholder-${n}`,
      slug: placeholderSource.slug,
      card: { ...placeholderSource.card, name: "Placeholder" },
    }))
  : [];
