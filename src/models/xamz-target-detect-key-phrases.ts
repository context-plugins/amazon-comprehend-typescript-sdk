import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDetectKeyPhrases = {
  Comprehend20171127DetectKeyPhrases: "Comprehend_20171127.DetectKeyPhrases",
} as const;
export type XAmzTargetDetectKeyPhrases =
  | (typeof XAmzTargetDetectKeyPhrases)[keyof typeof XAmzTargetDetectKeyPhrases]
  | (string & {});

export const xAmzTargetDetectKeyPhrasesSchema: EnumSchema<XAmzTargetDetectKeyPhrases> =
  s.enumOf<XAmzTargetDetectKeyPhrases>(XAmzTargetDetectKeyPhrases);
