import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTargetedSentimentDetectionJobs = {
  Comprehend20171127ListTargetedSentimentDetectionJobs:
    "Comprehend_20171127.ListTargetedSentimentDetectionJobs",
} as const;
export type XAmzTargetListTargetedSentimentDetectionJobs =
  | (typeof XAmzTargetListTargetedSentimentDetectionJobs)[keyof typeof XAmzTargetListTargetedSentimentDetectionJobs]
  | (string & {});

export const xAmzTargetListTargetedSentimentDetectionJobsSchema: EnumSchema<XAmzTargetListTargetedSentimentDetectionJobs> =
  s.enumOf<XAmzTargetListTargetedSentimentDetectionJobs>(XAmzTargetListTargetedSentimentDetectionJobs);
