import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDetectDominantLanguage = {
  Comprehend20171127DetectDominantLanguage: "Comprehend_20171127.DetectDominantLanguage",
} as const;
export type XAmzTargetDetectDominantLanguage =
  | (typeof XAmzTargetDetectDominantLanguage)[keyof typeof XAmzTargetDetectDominantLanguage]
  | (string & {});

export const xAmzTargetDetectDominantLanguageSchema: EnumSchema<XAmzTargetDetectDominantLanguage> =
  s.enumOf<XAmzTargetDetectDominantLanguage>(XAmzTargetDetectDominantLanguage);
