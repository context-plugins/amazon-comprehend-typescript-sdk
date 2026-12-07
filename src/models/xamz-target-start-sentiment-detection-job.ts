import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartSentimentDetectionJob = {
  Comprehend20171127StartSentimentDetectionJob: "Comprehend_20171127.StartSentimentDetectionJob",
} as const;
export type XAmzTargetStartSentimentDetectionJob =
  | (typeof XAmzTargetStartSentimentDetectionJob)[keyof typeof XAmzTargetStartSentimentDetectionJob]
  | (string & {});

export const xAmzTargetStartSentimentDetectionJobSchema: EnumSchema<XAmzTargetStartSentimentDetectionJob> =
  s.enumOf<XAmzTargetStartSentimentDetectionJob>(XAmzTargetStartSentimentDetectionJob);
