import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopTargetedSentimentDetectionJob = {
  Comprehend20171127StopTargetedSentimentDetectionJob:
    "Comprehend_20171127.StopTargetedSentimentDetectionJob",
} as const;
export type XAmzTargetStopTargetedSentimentDetectionJob =
  | (typeof XAmzTargetStopTargetedSentimentDetectionJob)[keyof typeof XAmzTargetStopTargetedSentimentDetectionJob]
  | (string & {});

export const xAmzTargetStopTargetedSentimentDetectionJobSchema: EnumSchema<XAmzTargetStopTargetedSentimentDetectionJob> =
  s.enumOf<XAmzTargetStopTargetedSentimentDetectionJob>(XAmzTargetStopTargetedSentimentDetectionJob);
