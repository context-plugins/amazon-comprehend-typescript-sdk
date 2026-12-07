import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartTargetedSentimentDetectionJob = {
  Comprehend20171127StartTargetedSentimentDetectionJob:
    "Comprehend_20171127.StartTargetedSentimentDetectionJob",
} as const;
export type XAmzTargetStartTargetedSentimentDetectionJob =
  | (typeof XAmzTargetStartTargetedSentimentDetectionJob)[keyof typeof XAmzTargetStartTargetedSentimentDetectionJob]
  | (string & {});

export const xAmzTargetStartTargetedSentimentDetectionJobSchema: EnumSchema<XAmzTargetStartTargetedSentimentDetectionJob> =
  s.enumOf<XAmzTargetStartTargetedSentimentDetectionJob>(XAmzTargetStartTargetedSentimentDetectionJob);
