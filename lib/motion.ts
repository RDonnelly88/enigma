import type { Transition } from "motion/react";

/*
 * How things move, so they all move alike. What comes, goes or changes is Motion's. What never stops, like a
 * spinner, is CSS in globals.css, which a phone can keep up without any help from the page.
 */

/** Straight to its place and no further, for a drawer or a wheel that clicks round. */
export const FIRM = { type: "spring", stiffness: 600, damping: 45 } satisfies Transition;
