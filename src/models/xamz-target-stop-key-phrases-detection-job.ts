import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopKeyPhrasesDetectionJob = {
  Comprehend20171127StopKeyPhrasesDetectionJob: "Comprehend_20171127.StopKeyPhrasesDetectionJob",
} as const;
export type XAmzTargetStopKeyPhrasesDetectionJob =
  | (typeof XAmzTargetStopKeyPhrasesDetectionJob)[keyof typeof XAmzTargetStopKeyPhrasesDetectionJob]
  | (string & {});

export const xAmzTargetStopKeyPhrasesDetectionJobSchema: EnumSchema<XAmzTargetStopKeyPhrasesDetectionJob> =
  s.enumOf<XAmzTargetStopKeyPhrasesDetectionJob>(XAmzTargetStopKeyPhrasesDetectionJob);
