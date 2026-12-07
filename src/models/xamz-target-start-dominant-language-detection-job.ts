import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartDominantLanguageDetectionJob = {
  Comprehend20171127StartDominantLanguageDetectionJob:
    "Comprehend_20171127.StartDominantLanguageDetectionJob",
} as const;
export type XAmzTargetStartDominantLanguageDetectionJob =
  | (typeof XAmzTargetStartDominantLanguageDetectionJob)[keyof typeof XAmzTargetStartDominantLanguageDetectionJob]
  | (string & {});

export const xAmzTargetStartDominantLanguageDetectionJobSchema: EnumSchema<XAmzTargetStartDominantLanguageDetectionJob> =
  s.enumOf<XAmzTargetStartDominantLanguageDetectionJob>(XAmzTargetStartDominantLanguageDetectionJob);
