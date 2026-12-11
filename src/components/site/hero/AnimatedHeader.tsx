import { IconArrowLeft02, IconLocation06 } from "@/components/icons/header";
import {
  BACKGROUND,
  FRAME_HEIGHT,
  PROOFS,
  RING,
  TITLE,
  WEB_FRAME_HEIGHT,
  WEB_PROOFS,
  WEB_RING,
  WEB_TITLE,
  type HeroProof,
} from "./heroSpec";

type AnimatedHeaderProps = {
  /** City shown beside the location pin. */
  location?: string;
  /** When given, the location becomes a button that reopens the city sheet. */
  onSelectLocation?: () => void;
};

type RingSpec = {
  readonly left: number;
  readonly top: number;
  readonly size: number;
  readonly outer: { readonly r: number; readonly width: number; readonly opacity: number };
  readonly inner: { readonly r: number; readonly width: number; readonly opacity: number };
  readonly dot: {
    readonly cx: number;
    readonly cy: number;
    readonly r: number;
    readonly opacity: number;
  };
};

/**
 * The ring, one turn per loop. Both frames draw the same three circles at
 * their own size — 106 on mobile, 215 at 1280 — and share the `hv-ring`
 * hook, because a rotation from 0 to 360 is the same keyframe either way.
 */
function Ring({ ring }: { ring: RingSpec }) {
  return (
    <svg
      className="hv-ring absolute"
      style={{ left: ring.left, top: ring.top }}
      width={ring.size}
      height={ring.size}
      viewBox={`0 0 ${ring.size} ${ring.size}`}
      fill="none"
    >
      <circle
        cx={ring.size / 2}
        cy={ring.size / 2}
        r={ring.outer.r}
        stroke="currentColor"
        strokeOpacity={ring.outer.opacity}
        strokeWidth={ring.outer.width}
      />
      <circle
        cx={ring.size / 2}
        cy={ring.size / 2}
        r={ring.inner.r}
        stroke="currentColor"
        strokeOpacity={ring.inner.opacity}
        strokeWidth={ring.inner.width}
      />
      <circle
        cx={ring.dot.cx}
        cy={ring.dot.cy}
        r={ring.dot.r}
        fill="currentColor"
        fillOpacity={ring.dot.opacity}
      />
    </svg>
  );
}

/**
 * The four lines that cycle, one per quarter of the loop.
 *
 * `hook` picks the keyframe set. The two frames cannot share one: the
 * desktop lines travel 9.2px where mobile travels 8, so hero_motion.py
 * derives a second set of tracks and the generator emits them under
 * hv-web-proof-N.
 */
function Proofs({
  proofs,
  hook,
  typeClass,
}: {
  proofs: readonly HeroProof[];
  hook: "hv-proof" | "hv-web-proof";
  typeClass: string;
}) {
  return (
    <>
      {proofs.map((proof) => (
        <p
          key={proof.id}
          className={`${hook}-${proof.id} ${typeClass} absolute text-center`}
          style={{ left: proof.left, top: proof.top, width: proof.width }}
        >
          {proof.text}
        </p>
      ))}
    </>
  );
}

/**
 * The 360 frame — Sep26 node 1398:19481.
 *
 * The two lines are a centred column here, their spacing coming from the
 * word's own leading rather than a gap.
 */
function MobileArtwork() {
  return (
    <div aria-hidden className="absolute inset-0">
      <Ring ring={RING} />
      <Proofs proofs={PROOFS} hook="hv-proof" typeClass="m-title-m-semibold" />

      {/* Last, so it sits over the ring. */}
      <div
        className="absolute flex flex-col items-center"
        style={{
          left: TITLE.left,
          top: TITLE.top,
          width: TITLE.width,
          gap: TITLE.gap,
        }}
      >
        <p className="m-title-m-semibold w-full text-center">{TITLE.welcome}</p>
        <p
          className="hero-word-bold w-full text-center"
          style={{ textShadow: TITLE.shadow }}
        >
          {TITLE.word}
        </p>
      </div>
    </div>
  );
}

/**
 * The 1152 frame — Sep26 node 1417:12231.
 *
 * Unlike mobile, the two title lines are placed independently rather than
 * stacked: Figma gives both the same 64.8px line box and sets each one's
 * own top, so they are absolute here too.
 */
function WebArtwork() {
  return (
    <div aria-hidden className="absolute inset-0">
      <Ring ring={WEB_RING} />
      <Proofs
        proofs={WEB_PROOFS}
        hook="hv-web-proof"
        typeClass="hero-proof-web"
      />

      <p
        className="hero-welcome-web absolute text-center"
        style={{
          left: WEB_TITLE.welcome.left,
          top: WEB_TITLE.welcome.top,
          width: WEB_TITLE.welcome.width,
        }}
      >
        {WEB_TITLE.welcome.text}
      </p>
      <p
        className="hero-word-bold-web absolute text-center"
        style={{
          left: WEB_TITLE.word.left,
          top: WEB_TITLE.word.top,
          width: WEB_TITLE.word.width,
          textShadow: WEB_TITLE.word.shadow,
        }}
      >
        {WEB_TITLE.word.text}
      </p>
    </div>
  );
}

/**
 * The homepage's animated header.
 *
 * Figma draws it twice and the two frames now say the same thing, so there
 * is one copy of the words for assistive tech rather than one per frame:
 * the artwork is hidden from AT entirely and the proposition is stated once,
 * in order, beside it. That was true before Sep26 as well, stopped being
 * true while the desktop frame still carried the old tag chips, and is true
 * again now that both frames read "Welcome to Health-verse".
 */
export function AnimatedHeader({
  location = "Bangalore",
  onSelectLocation,
}: AnimatedHeaderProps) {
  const locationContent = (
    <>
      <IconLocation06 className="size-4 shrink-0" />
      <span className="m-title-m-semibold">{location}</span>
    </>
  );

  return (
    /* On desktop the nav sits in its own 64px white row above the artwork;
       on mobile it still overlays the artwork. */
    <div className="relative w-(--container-frame) xl:w-full xl:pt-16">
    <header
      /* Sep26 rounds the mobile frame's bottom corners; the 1280 frame is
         square, so the radius is dropped at xl. */
      className="relative h-(--hero-h) w-(--container-frame) overflow-clip rounded-b-4xl text-base-white xl:h-(--hero-h-web) xl:w-full xl:rounded-none"
      style={
        {
          "--hero-h": `${FRAME_HEIGHT}px`,
          "--hero-h-web": `${WEB_FRAME_HEIGHT}px`,
          background: BACKGROUND,
        } as React.CSSProperties
      }
    >
      <div className="xl:hidden">
        <MobileArtwork />
      </div>
      <div className="hidden xl:block">
        <WebArtwork />
      </div>

      <h1 className="sr-only">
        {TITLE.welcome} {TITLE.word}
      </h1>
      <ul className="sr-only">
        {PROOFS.map((proof) => (
          <li key={proof.id}>{proof.text}</li>
        ))}
      </ul>
    </header>

      {/* --- navigation, above the artwork --------------------------------
          White on the gradient, and without the wallet the white header
          carries — this is the nav as node 1208:3643 draws it, not a restyle
          of Header.tsx, which is left untouched for the other screens.

          Neither Sep26 header node draws a nav, so this one carries over
          unchanged at both widths: the same 64px row over the artwork, which
          the mobile ring (top 68) and title (top 75.5) both clear, as does
          everything in the 283-tall desktop frame. */}
      <nav className="absolute inset-x-0 top-0 flex h-16 items-center px-xl py-md text-base-white xl:text-textcolor-grey-900-primary">
        <div className="flex items-center gap-md">
          <button
            type="button"
            aria-label="Go back"
            className="flex size-6 items-center justify-center"
          >
            <IconArrowLeft02 className="size-6" />
          </button>

          {onSelectLocation ? (
            <button
              type="button"
              onClick={onSelectLocation}
              aria-label={`Change city, currently ${location}`}
              className="flex items-center gap-xs"
            >
              {locationContent}
            </button>
          ) : (
            <p className="flex items-center gap-xs">{locationContent}</p>
          )}
        </div>
      </nav>
    </div>
  );
}
