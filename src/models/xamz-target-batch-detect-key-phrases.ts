import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchDetectKeyPhrases = {
  Comprehend20171127BatchDetectKeyPhrases: "Comprehend_20171127.BatchDetectKeyPhrases",
} as const;
export type XAmzTargetBatchDetectKeyPhrases =
  | (typeof XAmzTargetBatchDetectKeyPhrases)[keyof typeof XAmzTargetBatchDetectKeyPhrases]
  | (string & {});

export const xAmzTargetBatchDetectKeyPhrasesSchema: EnumSchema<XAmzTargetBatchDetectKeyPhrases> =
  s.enumOf<XAmzTargetBatchDetectKeyPhrases>(XAmzTargetBatchDetectKeyPhrases);
