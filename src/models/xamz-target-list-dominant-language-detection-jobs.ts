import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDominantLanguageDetectionJobs = {
  Comprehend20171127ListDominantLanguageDetectionJobs:
    "Comprehend_20171127.ListDominantLanguageDetectionJobs",
} as const;
export type XAmzTargetListDominantLanguageDetectionJobs =
  | (typeof XAmzTargetListDominantLanguageDetectionJobs)[keyof typeof XAmzTargetListDominantLanguageDetectionJobs]
  | (string & {});

export const xAmzTargetListDominantLanguageDetectionJobsSchema: EnumSchema<XAmzTargetListDominantLanguageDetectionJobs> =
  s.enumOf<XAmzTargetListDominantLanguageDetectionJobs>(XAmzTargetListDominantLanguageDetectionJobs);
