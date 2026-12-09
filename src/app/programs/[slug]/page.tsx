import { notFound } from "next/navigation";
import { ProgramDetailsBody } from "@/components/site/details/ProgramDetailsBody";
import { PROGRAMS, findProgram } from "@/components/site/programs/catalog";

export function generateStaticParams() {
  return PROGRAMS.map(({ slug }) => ({ slug }));
}

/**
 * The page stays a server component so the route keeps its static
 * generation; the body is a client component because choosing a plan length
 * is interactive and the pill and the buy bar both read that choice.
 */
export default async function ProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = findProgram(slug);
  if (!program) notFound();

  return <ProgramDetailsBody details={program.details} slug={slug} />;
}
