import type { Pattern } from "../types";

export const patternExpectations: Record<Pattern, string[]> = {
  button: [
    "Has an accessible name",
    "Is a native <button> element or has role=\"button\"",
    "Is keyboard focusable",
    "Responds to Enter and Space keys",
  ],
  input: [
    "Has an associated visible label via <label> + htmlFor",
    "Has an accessible name via aria-labelledby or aria-label as fallback",
    "Is keyboard focusable",
    "Has a descriptive placeholder (optional, not a substitute for label)",
  ],
  dialog: [
    "Has an accessible name via aria-labelledby or aria-label",
    "Moves focus inside on open",
    "Returns focus to trigger on close",
    "Can be closed with Escape",
    "Traps focus while open",
    "Has role=\"dialog\" or uses native <dialog>",
  ],
};
