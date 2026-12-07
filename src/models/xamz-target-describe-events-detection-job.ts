import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEventsDetectionJob = {
  Comprehend20171127DescribeEventsDetectionJob: "Comprehend_20171127.DescribeEventsDetectionJob",
} as const;
export type XAmzTargetDescribeEventsDetectionJob =
  | (typeof XAmzTargetDescribeEventsDetectionJob)[keyof typeof XAmzTargetDescribeEventsDetectionJob]
  | (string & {});

export const xAmzTargetDescribeEventsDetectionJobSchema: EnumSchema<XAmzTargetDescribeEventsDetectionJob> =
  s.enumOf<XAmzTargetDescribeEventsDetectionJob>(XAmzTargetDescribeEventsDetectionJob);
