import { ProgramSpotlightCard } from "@/components/site/programs/ProgramSpotlightCard";
import { HOME_FEATURED, findProgram } from "@/components/site/programs/catalog";

/**
 * Featured Program — Figma "Health Verse Revamp_Sep26", node 1398:19477.
 *
 * Singular: Sep26 splits the old three-card Featured Programs list into one
 * spotlit programme here and the remainder under OtherPrograms.
 *
 * The card is 720 wide at 1280 — node 1413:11353's own width, not the 1152
 * content box. It was held to 368 while no desktop frame existed; that
 * placeholder is now gone. Whether 720 is meant to sit left, centred, or
 * beside something else is still unstated: there is a frame for the card but
 * not for the section around it, so it stays left-aligned as it was.
 */
export function FeaturedProgram() {
  const program = findProgram(HOME_FEATURED);
  if (!program?.spotlight) return null;

  return (
    <section
      aria-labelledby="featured-program"
      className="flex flex-col gap-xl pt-4xl"
    >
      <h2
        id="featured-program"
        className="m-title-l-semibold text-textcolor-grey-900-primary"
      >
        Featured Program
      </h2>

      <div className="xl:max-w-[720px]">
        <ProgramSpotlightCard {...program.spotlight} slug={program.slug} />
      </div>
    </section>
  );
}
