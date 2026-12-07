import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartKeyPhrasesDetectionJob = {
  Comprehend20171127StartKeyPhrasesDetectionJob: "Comprehend_20171127.StartKeyPhrasesDetectionJob",
} as const;
export type XAmzTargetStartKeyPhrasesDetectionJob =
  | (typeof XAmzTargetStartKeyPhrasesDetectionJob)[keyof typeof XAmzTargetStartKeyPhrasesDetectionJob]
  | (string & {});

export const xAmzTargetStartKeyPhrasesDetectionJobSchema: EnumSchema<XAmzTargetStartKeyPhrasesDetectionJob> =
  s.enumOf<XAmzTargetStartKeyPhrasesDetectionJob>(XAmzTargetStartKeyPhrasesDetectionJob);
