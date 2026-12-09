"use client";

import { useState } from "react";
import { BillSummary } from "@/components/site/details/BillSummary";
import { BuyBar } from "@/components/site/details/BuyBar";
import { Collapsible } from "@/components/site/details/Collapsible";
import { DetailsBanner } from "@/components/site/details/DetailsBanner";
import { DetailsHeader } from "@/components/site/details/DetailsHeader";
import { DetailsReviews } from "@/components/site/details/DetailsReviews";
import { DurationSheet } from "@/components/site/details/DurationSheet";
import { PlanDetails } from "@/components/site/details/PlanDetails";
import { IconArrowDown01 } from "@/components/icons/program-details";
import type { ProgramDetails } from "@/components/site/programs/catalog";
import { CityPicker } from "@/components/city/CityPicker";

/**
 * The details page body.
 *
 * It is a client component only because the plan length is chosen on this
 * page and three things follow from it — the pill's own label, and the price
 * in the buy bar — which sit on opposite sides of the page and so need a
 * common owner. The page itself stays a server component and keeps its
 * static generation.
 */
export function ProgramDetailsBody({
  details,
  slug,
}: {
  details: ProgramDetails;
  slug: string;
}) {
  const durations = details.durations ?? [];
  /* A single length is not a choice, so the pill only appears from two up. */
  const switchable = durations.length > 1;

  const [months, setMonths] = useState(
    () => durations[durations.length - 1]?.months ?? 0,
  );
  const [sheetOpen, setSheetOpen] = useState(false);

  const selected = durations.find((d) => d.months === months);
  const buy = details.buy
    ? { total: selected?.price ?? details.buy.total }
    : null;

  return (
    <>
      <DetailsHeader title={details.headerTitle} />

      {/* Reserves the sticky bar's height so the last element can scroll
          clear of it. The bar measures 168 since the "Please note" strip went
          to 12px and wrapped to a third line; 176 leaves a little slack. */}
      <main className="flex flex-col gap-3xl px-xl pt-3xl pb-44 xl:px-none">
        <div className="flex flex-col gap-xl">
          <DetailsBanner details={details} />

          {switchable ? (
            /* Sep26 node 1398:21587. The duration becomes a control, so the
               row centres on it rather than hanging from the title's first
               line, and the title block gains an 8px gap. */
            <div className="flex w-full items-center gap-xl">
              <div className="flex flex-1 flex-col items-start justify-center gap-md">
                {/* Sep26 node 1421:13827 — name, dot and length on one line,
                    with the picker beneath it. The length is written twice
                    over, so both read from the selection rather than letting
                    the line say 12 while the pill says 3. */}
                <div className="flex items-center gap-xs">
                  <h1 className="m-title-l-semibold text-textcolor-grey-900-primary xl:d-title-m-semibold">
                    {details.title}
                  </h1>
                  <span
                    aria-hidden
                    className="size-1 shrink-0 rounded-full bg-textcolor-grey-700-secondary"
                  />
                  <p className="m-title-l-regular text-textcolor-grey-700-secondary">
                    {months} months
                  </p>
                </div>
                {/* 28px tall: Figma's 4px padding on a 20px line, with the
                    1px stroke drawn inside the frame — measured 28 on the
                    render, which is why this is an inset ring and not a
                    border. */}
                <button
                  type="button"
                  onClick={() => setSheetOpen(true)}
                  aria-haspopup="dialog"
                  aria-expanded={sheetOpen}
                  aria-label={`Change plan duration, currently ${months} Months`}
                  className="m-title-m-medium flex shrink-0 items-center justify-center gap-[0.625rem] rounded-md bg-brand-blue-25 px-lg py-xs text-brand-blue-700 inset-ring-1 inset-ring-brand-blue-600"
                >
                  {months} Months
                  <IconArrowDown01 className="size-4 shrink-0" />
                </button>
              </div>
              <CityPicker />
            </div>
          ) : (
            /* The programme offers one length, so the duration stays the
               plain line it has always been. */
            <div className="flex w-full items-start gap-xl">
              <div className="flex flex-1 flex-col">
                <h1 className="m-title-l-semibold text-textcolor-grey-900-primary xl:d-title-m-semibold">
                  {details.title}
                </h1>
                <p className="m-body-m-regular text-textcolor-grey-700-secondary xl:d-title-s-medium">
                  {details.duration}
                </p>
              </div>
              <CityPicker />
            </div>
          )}
        </div>

        {details.features.length > 0 && (
          <PlanDetails features={details.features} />
        )}

        {details.terms.length > 0 && (
          <Collapsible title="Terms and Conditions">
            <ol className="m-body-s-regular flex list-decimal flex-col gap-md ps-[18px] text-textcolor-grey-700-secondary">
              {details.terms.map((term) => (
                <li key={term}>{term}</li>
              ))}
            </ol>
          </Collapsible>
        )}

        {details.bill && <BillSummary bill={details.bill} />}

        {details.reviews.length > 0 && (
          <DetailsReviews reviews={details.reviews} />
        )}

        <a
          href="tel:"
          className="flex w-full items-center justify-center gap-sm rounded-md bg-base-white px-xl py-md text-brand-blue-600 shadow-xs inset-ring-1 inset-ring-brand-blue-300 xl:mx-auto xl:w-auto"
        >
          {/* Figma's button nests a 2px vertical "Text padding" frame inside
              the 8px one, which is what makes the control 40px rather than 36. */}
          <span className="m-title-m-semibold py-xxs">
            Still Have Questions? Call Us
          </span>
        </a>
      </main>

      {buy && <BuyBar buy={buy} slug={slug} />}

      {sheetOpen && (
        <DurationSheet
          durations={durations}
          selectedMonths={months}
          onSelect={(next) => {
            setMonths(next);
            setSheetOpen(false);
          }}
          onDismiss={() => setSheetOpen(false)}
        />
      )}
    </>
  );
}
