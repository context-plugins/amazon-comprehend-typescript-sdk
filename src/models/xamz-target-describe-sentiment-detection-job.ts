import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeSentimentDetectionJob = {
  Comprehend20171127DescribeSentimentDetectionJob: "Comprehend_20171127.DescribeSentimentDetectionJob",
} as const;
export type XAmzTargetDescribeSentimentDetectionJob =
  | (typeof XAmzTargetDescribeSentimentDetectionJob)[keyof typeof XAmzTargetDescribeSentimentDetectionJob]
  | (string & {});

export const xAmzTargetDescribeSentimentDetectionJobSchema: EnumSchema<XAmzTargetDescribeSentimentDetectionJob> =
  s.enumOf<XAmzTargetDescribeSentimentDetectionJob>(XAmzTargetDescribeSentimentDetectionJob);
