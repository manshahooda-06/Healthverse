import Link from "next/link";
import { ProgramCard } from "@/components/site/programs/ProgramCard";
import { HOME_OTHER, HOME_PLACEHOLDERS, findProgram } from "@/components/site/programs/catalog";

/**
 * Other Programs — Figma "Health Verse Revamp_Sep26", node 1398:19477.
 *
 * Everything the landing page lists apart from the spotlit programme, drawn
 * with the card this project already had. Which programmes appear is
 * HOME_OTHER's business, not this component's; Cult Pro is deliberately not
 * among them.
 *
 * See All is NOT in the Sep26 frame. It is kept by decision, because it is
 * the only route from the landing page to /programs — without it that page
 * and Cult Pro's details page become unreachable from here. It moves to the
 * foot of this section, since this is now the list it belongs to.
 */
export function OtherPrograms() {
  const programs = HOME_OTHER.map(findProgram).filter(
    (program): program is NonNullable<typeof program> => Boolean(program),
  );
  if (programs.length === 0) return null;

  return (
    <section
      aria-labelledby="other-programs"
      className="flex flex-col gap-xl pt-3xl"
    >
      <h2
        id="other-programs"
        className="m-title-l-semibold text-textcolor-grey-900-primary"
      >
        Other Programs
      </h2>

      <div className="flex flex-col gap-xl xl:gap-3xl">
        {/* The same 3 x 368 + 2 x 24 = 1152 grid the homepage list used
            before Sep26 split it in two. */}
        <ul className="flex flex-col gap-xl xl:grid xl:grid-cols-3 xl:gap-3xl">
          {programs.map(({ slug, card }) => (
            <li key={slug}>
              <ProgramCard {...card} slug={slug} />
            </li>
          ))}
          {HOME_PLACEHOLDERS.map(({ key, slug, card }) => (
            <li key={key}>
              <ProgramCard {...card} slug={slug} />
            </li>
          ))}
        </ul>

        {/* Inset ring rather than a border, so the button stays 44px tall —
            Figma draws its stroke inside the frame. Centred at 1280, where
            the design puts it. */}
        <Link
          href="/programs"
          className="flex w-full items-center justify-center gap-sm rounded-md bg-button-secondary-bg px-xl py-[10px] shadow-xs inset-ring-1 inset-ring-button-secondary-border xl:mx-auto xl:w-auto"
        >
          <span className="body-s-semibold px-xxs text-button-secondary-fg">
            See All
          </span>
        </Link>
      </div>
    </section>
  );
}
