import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Classification mode indicates whether the documents are MULTI_CLASS or MULTI_LABEL. */
export const ModeDocumentClassificationConfig = {
  MultiClass: "MULTI_CLASS",
  MultiLabel: "MULTI_LABEL",
} as const;
export type ModeDocumentClassificationConfig =
  | (typeof ModeDocumentClassificationConfig)[keyof typeof ModeDocumentClassificationConfig]
  | (string & {});

export const modeDocumentClassificationConfigSchema: EnumSchema<ModeDocumentClassificationConfig> =
  s.enumOf<ModeDocumentClassificationConfig>(ModeDocumentClassificationConfig);
