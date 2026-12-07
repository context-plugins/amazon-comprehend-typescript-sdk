import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopSentimentDetectionJob = {
  Comprehend20171127StopSentimentDetectionJob: "Comprehend_20171127.StopSentimentDetectionJob",
} as const;
export type XAmzTargetStopSentimentDetectionJob =
  | (typeof XAmzTargetStopSentimentDetectionJob)[keyof typeof XAmzTargetStopSentimentDetectionJob]
  | (string & {});

export const xAmzTargetStopSentimentDetectionJobSchema: EnumSchema<XAmzTargetStopSentimentDetectionJob> =
  s.enumOf<XAmzTargetStopSentimentDetectionJob>(XAmzTargetStopSentimentDetectionJob);
