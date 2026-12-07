import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSentimentDetectionJobs = {
  Comprehend20171127ListSentimentDetectionJobs: "Comprehend_20171127.ListSentimentDetectionJobs",
} as const;
export type XAmzTargetListSentimentDetectionJobs =
  | (typeof XAmzTargetListSentimentDetectionJobs)[keyof typeof XAmzTargetListSentimentDetectionJobs]
  | (string & {});

export const xAmzTargetListSentimentDetectionJobsSchema: EnumSchema<XAmzTargetListSentimentDetectionJobs> =
  s.enumOf<XAmzTargetListSentimentDetectionJobs>(XAmzTargetListSentimentDetectionJobs);
