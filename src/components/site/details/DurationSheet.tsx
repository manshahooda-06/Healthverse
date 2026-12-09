"use client";

import { useId } from "react";
import { BottomSheet } from "@/components/ui/BottomSheet";
import type { PlanDuration } from "@/components/site/programs/catalog";

/**
 * Choose plan duration — Figma "Health Verse Revamp_Sep26", node 1417:11978.
 *
 * Opened by the duration pill on the details page. There is no Apply button
 * in the design: picking a row selects it and closes the sheet.
 *
 * The sheet's shell — 24px top corners, Drop shadow/Normal, 24px bottom
 * padding and the 40x4 handle — is BottomSheet's already, so only the
 * contents live here. Figma's node is still called "City selector"; it is a
 * copy of that sheet with new contents, which is why the layer name does not
 * match what it does.
 */
export function DurationSheet({
  durations,
  selectedMonths,
  onSelect,
  onDismiss,
}: {
  durations: PlanDuration[];
  selectedMonths: number;
  onSelect: (months: number) => void;
  onDismiss: () => void;
}) {
  const titleId = useId();
  const name = useId();

  return (
    <BottomSheet labelledBy={titleId} onDismiss={onDismiss} dismissOnOutsideClick>
      {/* Figma puts 4px between the handle block and the content, then 16px
          between everything inside it. */}
      <div className="flex flex-col gap-xl px-xl pt-xs">
        <h2
          id={titleId}
          className="m-title-m-semibold text-textcolor-grey-900-primary"
        >
          Choose plan duration
        </h2>

        {/* Figma exports this rule as an image; it is a plain 1px line. The
            colour is not bound to a variable there, so it takes the same
            gray-light-mode/100 the other sheets' rules use. */}
        <span aria-hidden className="h-px w-full shrink-0 bg-gray-light-mode-100" />

        <ul className="flex flex-col gap-xl">
          {durations.map((duration) => {
            const on = duration.months === selectedMonths;
            return (
              <li key={duration.months}>
                <label
                  className={`flex w-full items-center gap-md rounded-xl px-lg py-xl inset-ring-1 ${
                    on ? "inset-ring-brand-blue-600" : "inset-ring-border-secondary"
                  }`}
                >
                  {/* Checked state is a blue disc with a white centre. An
                      inset ring draws it without a second element: 5px of
                      brand blue around a white 6px core, which is Figma's
                      "Check" at inset 31.25% of 16. */}
                  <input
                    type="radio"
                    name={name}
                    checked={on}
                    onChange={() => onSelect(duration.months)}
                    className="size-4 shrink-0 appearance-none rounded-full inset-ring-1 inset-ring-gray-light-mode-300 checked:bg-base-white checked:inset-ring-[5px] checked:inset-ring-brand-blue-600"
                  />
                  <span className="m-body-m-regular flex-1 text-textcolor-grey-900-primary">
                    {duration.months} months
                  </span>
                  <span className="m-body-m-regular shrink-0 text-textcolor-grey-900-primary">
                    ₹{duration.price}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    </BottomSheet>
  );
}
