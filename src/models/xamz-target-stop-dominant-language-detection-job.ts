import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopDominantLanguageDetectionJob = {
  Comprehend20171127StopDominantLanguageDetectionJob: "Comprehend_20171127.StopDominantLanguageDetectionJob",
} as const;
export type XAmzTargetStopDominantLanguageDetectionJob =
  | (typeof XAmzTargetStopDominantLanguageDetectionJob)[keyof typeof XAmzTargetStopDominantLanguageDetectionJob]
  | (string & {});

export const xAmzTargetStopDominantLanguageDetectionJobSchema: EnumSchema<XAmzTargetStopDominantLanguageDetectionJob> =
  s.enumOf<XAmzTargetStopDominantLanguageDetectionJob>(XAmzTargetStopDominantLanguageDetectionJob);
