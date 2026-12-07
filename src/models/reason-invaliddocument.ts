import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ReasonInvaliddocument = {
  InvalidDocument: "INVALID_DOCUMENT",
} as const;
export type ReasonInvaliddocument =
  | (typeof ReasonInvaliddocument)[keyof typeof ReasonInvaliddocument]
  | (string & {});

export const reasonInvaliddocumentSchema: EnumSchema<ReasonInvaliddocument> =
  s.enumOf<ReasonInvaliddocument>(ReasonInvaliddocument);
