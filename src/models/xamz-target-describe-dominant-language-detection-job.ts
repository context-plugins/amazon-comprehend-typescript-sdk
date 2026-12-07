import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDominantLanguageDetectionJob = {
  Comprehend20171127DescribeDominantLanguageDetectionJob:
    "Comprehend_20171127.DescribeDominantLanguageDetectionJob",
} as const;
export type XAmzTargetDescribeDominantLanguageDetectionJob =
  | (typeof XAmzTargetDescribeDominantLanguageDetectionJob)[keyof typeof XAmzTargetDescribeDominantLanguageDetectionJob]
  | (string & {});

export const xAmzTargetDescribeDominantLanguageDetectionJobSchema: EnumSchema<XAmzTargetDescribeDominantLanguageDetectionJob> =
  s.enumOf<XAmzTargetDescribeDominantLanguageDetectionJob>(XAmzTargetDescribeDominantLanguageDetectionJob);
