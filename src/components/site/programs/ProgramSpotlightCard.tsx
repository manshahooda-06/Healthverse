import Image from "next/image";
import { Button } from "@/components/ui/Button";

/**
 * The Spotlight listing card — Figma "Health Verse Revamp_Sep26".
 *
 *   360:  node 1413:11353's mobile sibling, 1398:20903, 328 wide
 *   1280: node 1413:11353 "… / Desktop", 720x211
 *
 * A different architecture from ProgramCard, not a restyle of it: the media
 * is a photograph that bleeds to the card edge with the partner's logo
 * sitting on it, and the price is a three-part block (struck MRP, saving,
 * then the figure) rather than a single line. ProgramCard is left untouched
 * so the two cards it still draws are unchanged.
 *
 * THE TWO FRAMES REARRANGE, they do not merely resize. At 1280 the card
 * turns on its side — media 352 on the left, body filling the rest — and the
 * foot of the body changes shape with it:
 *
 *   price and CTA   side by side, CTA hugging  ->  stacked, CTA full width
 *   tax note        its own line below         ->  inline, in brackets
 *   BESTSELLER tag  rounded into two corners   ->  one, since the media's
 *                                                  top-right is now the
 *                                                  middle of the card
 *
 * One DOM serves both. The media is shared rather than duplicated because a
 * hidden <Image> is still fetched, and a second copy of this photograph is
 * not worth a breakpoint; only the CTA exists twice, since nothing about it
 * survives the rearrangement.
 */

/* Both gradients are written out rather than built from Tailwind's gradient
   utilities: v4 interpolates those in oklab by default, while Figma's are
   sRGB. Same reason the animated header keeps its gradient as a literal. */

/** Figma: Scrim — brand-blue/950, transparent until 40%, 80% at the foot. */
const SCRIM =
  "linear-gradient(to bottom in srgb," +
  " color-mix(in srgb, var(--color-brand-blue-950) 0%, transparent) 40%," +
  " color-mix(in srgb, var(--color-brand-blue-950) 80%, transparent) 100%)";

/** Figma: success-green/Gradients - Green/Dark/900 ↗︎ 700 (45deg). Figma
    exports this fill as a PNG; both stops are on the project's green ramp —
    sampling the export returns #094b2c and #0f7a48 exactly — so it is drawn
    rather than shipped as a raster. */
const TAG_FILL =
  "linear-gradient(45deg in srgb," +
  " var(--color-green-900) 0%, var(--color-green-700) 100%)";

export type SpotlightCardProps = {
  /** The photograph behind the logo chip. Carries no branding of its own. */
  media: { src: string; alt: string };
  /** Corner ribbon, e.g. "BESTSELLER". Omitted when the card has none. */
  tag?: string;
  name: string;
  duration: string;
  /** `mrp` renders struck through, `save` in green beside it, `now` as the
      figure, and `period` is the billing suffix ("/year"). */
  price: { mrp: string; save: string; now: string; period?: string };
  /** Figma's wording. At 1280 it is bracketed and moves onto the price line,
      which is why it is stored without brackets and they are added there. */
  taxNote?: string;
  /** Identifies the programme to the details page the CTA opens. */
  slug: string;
};

export function ProgramSpotlightCard({
  media,
  tag,
  name,
  duration,
  price,
  taxNote = "inclusive of all taxes",
  slug,
}: SpotlightCardProps) {
  const href = `/programs/${slug}`;
  const cta = `Buy Now — ${name}`;

  /* Figma draws the card stroke inside the frame, so a CSS border would add
     2px to the width in the grid; an inset ring paints the same 1px line
     without affecting layout.

     That choice is visible in two figures at 1280. The card comes out 209
     tall against the frame's 211, and its body 368 wide against the frame's
     366 — because Figma spends 1px a side on a border outside a 718x209
     content box, and this spends it on content inside a 720x209 one. The
     outer 720 and the 352 media match exactly; the 2px lands in the body. */
  return (
    <article className="flex w-full flex-col overflow-clip rounded-2xl bg-base-white shadow-elevation-1 inset-ring-1 inset-ring-gray-light-mode-100 xl:flex-row xl:items-center">
      <div className="relative h-[172px] w-full shrink-0 overflow-clip xl:h-auto xl:w-[352px] xl:self-stretch">
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes="(min-width: 1280px) 352px, 328px"
          className="object-cover"
        />

        <div aria-hidden className="absolute inset-0" style={{ background: SCRIM }} />

        {tag && (
          /* At 360 this corner is the card's own, so it carries the 16 on
             both outer edges. At 1280 the media's top-right is the middle of
             the card and only the bottom-left stays rounded. */
          <p
            className="m-title-s-semibold absolute top-0 right-0 flex items-center rounded-tr-2xl rounded-bl-2xl px-lg py-[3px] text-base-white xl:rounded-tr-none"
            style={{ background: TAG_FILL }}
          >
            {tag}
          </p>
        )}

        {/* 12 from the foot and the left at 360, 16 at 1280. */}
        <div className="absolute bottom-lg left-lg flex items-start rounded-md bg-base-white px-[0.625rem] py-md xl:bottom-xl xl:left-xl">
          {/* The design's own asset is a screenshot of the FITPASS site, with
              the page's nav text below the wordmark hidden by an overflow
              crop. The project already ships the same mark, cleanly cut at
              309x48 — 3x the 102x16 chip — so that is used instead.
              Decorative: the name is directly below as text. */}
          <Image
            src="/brands/fitpass.webp"
            alt=""
            width={309}
            height={48}
            className="h-4 w-auto"
          />
        </div>
      </div>

      <div className="flex flex-col gap-lg p-xl xl:min-w-0 xl:flex-1 xl:px-3xl xl:py-2xl">
        <div className="flex w-full items-center gap-xs">
          <p className="m-title-l-semibold text-textcolor-grey-900-primary">
            {name}
          </p>
          {/* Figma exports this as a 4px #47566A circle; the same dot the
              other cards already draw in CSS. */}
          <span
            aria-hidden
            className="size-1 shrink-0 rounded-full bg-textcolor-grey-700-secondary"
          />
          <p className="m-title-l-regular text-textcolor-grey-700-secondary">
            {duration}
          </p>
        </div>

        {/* Figma gives this a raw #ebeef1 rather than a bound variable; it is
            gray-light-mode/50, one step up the ramp from the card's stroke. */}
        <span aria-hidden className="h-px w-full shrink-0 bg-gray-light-mode-50" />

        <div className="flex flex-col gap-xs xl:gap-lg">
          {/* `xl:block` dissolves this row at 1280, which drops the price and
              the CTA onto their own lines. */}
          <div className="flex w-full items-end justify-between xl:block">
            <div className="flex flex-col">
              <span className="flex items-center gap-sm">
                <s className="m-body-s-regular text-textcolor-grey-500-disabled">
                  {price.mrp}
                </s>
                <span className="m-title-s-semibold text-textcolor-green-700">
                  {price.save}
                </span>
              </span>

              {/* 360 sets the figure and its suffix on a shared baseline. 1280
                  bottom-aligns them instead and lifts the small type 6px, so
                  the suffix and the bracketed note sit off the figure's foot
                  rather than its baseline. */}
              <span className="flex items-baseline gap-xs xl:items-end xl:gap-md">
                <span className="flex items-baseline gap-xs xl:items-end">
                  <span className="m-display-m-semibold text-textcolor-grey-900-primary">
                    {price.now}
                  </span>
                  {price.period && (
                    <span className="m-title-m-medium text-textcolor-grey-700-secondary xl:pb-[6px]">
                      {price.period}
                    </span>
                  )}
                </span>
                <span className="m-title-m-medium hidden text-textcolor-grey-700-secondary xl:inline-flex xl:pb-[6px]">
                  ({taxNote})
                </span>
              </span>
            </div>

            {/* Figma's node is Buttons/Button at the size whose padding is
                16/8 on radius 8 — the `md` this project already has. */}
            <div className="xl:hidden">
              <Button label="Buy Now" href={href} size="md" aria-label={cta} />
            </div>
          </div>

          <p className="m-body-s-regular text-textcolor-grey-700-secondary xl:hidden">
            {taxNote}
          </p>

          {/* 1280 takes the whole width at `xl` — padding 20/12 on radius 10,
              with a 16/24 label. Separate from the one above rather than a
              responsive size, because it changes slot as well as size. */}
          <div className="hidden xl:block">
            <Button
              label="Buy Now"
              href={href}
              size="xl"
              fullWidth
              aria-label={cta}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
