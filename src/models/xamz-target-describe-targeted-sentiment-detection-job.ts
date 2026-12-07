import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeTargetedSentimentDetectionJob = {
  Comprehend20171127DescribeTargetedSentimentDetectionJob:
    "Comprehend_20171127.DescribeTargetedSentimentDetectionJob",
} as const;
export type XAmzTargetDescribeTargetedSentimentDetectionJob =
  | (typeof XAmzTargetDescribeTargetedSentimentDetectionJob)[keyof typeof XAmzTargetDescribeTargetedSentimentDetectionJob]
  | (string & {});

export const xAmzTargetDescribeTargetedSentimentDetectionJobSchema: EnumSchema<XAmzTargetDescribeTargetedSentimentDetectionJob> =
  s.enumOf<XAmzTargetDescribeTargetedSentimentDetectionJob>(XAmzTargetDescribeTargetedSentimentDetectionJob);
