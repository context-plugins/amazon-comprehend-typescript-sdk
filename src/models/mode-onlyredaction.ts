import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the output provides the locations (offsets) of PII entities or a file in which
 * PII entities are redacted.
 */
export const ModeOnlyredaction = {
  OnlyRedaction: "ONLY_REDACTION",
  OnlyOffsets: "ONLY_OFFSETS",
} as const;
export type ModeOnlyredaction = (typeof ModeOnlyredaction)[keyof typeof ModeOnlyredaction] | (string & {});

export const modeOnlyredactionSchema: EnumSchema<ModeOnlyredaction> =
  s.enumOf<ModeOnlyredaction>(ModeOnlyredaction);
