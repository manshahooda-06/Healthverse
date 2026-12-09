type FooterProps = {
  heading?: string;
  copy?: string;
};

/**
 * Footer — Figma Sep26 node 1413:11226 at 360x140; 1152x160 at 1280.
 *
 * Sep26 changed two things on the 360 frame:
 *
 *   * the surface went from `creatives-banners/Cyan/Gradient Surface` to a
 *     plain left-to-right brand ramp, brand/50 -> brand/25;
 *   * the second line stopped being Lora. It is now Lexend Deca at 14/20
 *     medium, where it used to match the heading's 18/28 serif. That is what
 *     takes the frame from 176 to 140: 40 + 28 + 12 + 20 + 40.
 *
 * BOTH NOW APPLY AT 1280 TOO, by instruction rather than from a frame — Sep26
 * redrew the landing page at 360 only, and the desktop footer is still the
 * older node (1363:79051). Holding them below xl had left the footer blue on
 * one breakpoint and cyan on the other, which was never going to be right.
 *
 * What did NOT follow is the copy's SIZE. It is 14/20 at both widths now,
 * sitting under a heading that still steps 18 -> 32, so the two are further
 * apart at 1280 than any frame has shown. Only the heading keeps an xl step;
 * if the desktop copy should scale with it, this is the line to change.
 *
 * The gradient is a plain CSS gradient, which interpolates in sRGB and so
 * matches Figma by default — the hero needs an explicit `in srgb` only
 * because Tailwind's bg-linear utility would otherwise blend in oklab.
 *
 * The 32px gap above the footer is a margin rather than padding, so the
 * surface starts below it instead of filling it.
 */
export function Footer({
  heading = "Healthverse",
  copy = "Start your fitness journey with Healthverse",
}: FooterProps) {
  return (
    <footer
      className="mt-4xl flex flex-col gap-lg px-xl py-5xl xl:gap-3xl"
      style={{
        backgroundImage:
          "linear-gradient(to right, var(--color-brand-blue-50), var(--color-brand-blue-25))",
      }}
    >
      <p className="marketing-display-xs-semibold text-textcolor-grey-900-primary xl:marketing-display-lg-semibold">
        {heading}
      </p>
      <p className="m-title-m-medium text-textcolor-grey-700-secondary">
        {copy}
      </p>
    </footer>
  );
}
