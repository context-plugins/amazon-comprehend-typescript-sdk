import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeTopicsDetectionJob = {
  Comprehend20171127DescribeTopicsDetectionJob: "Comprehend_20171127.DescribeTopicsDetectionJob",
} as const;
export type XAmzTargetDescribeTopicsDetectionJob =
  | (typeof XAmzTargetDescribeTopicsDetectionJob)[keyof typeof XAmzTargetDescribeTopicsDetectionJob]
  | (string & {});

export const xAmzTargetDescribeTopicsDetectionJobSchema: EnumSchema<XAmzTargetDescribeTopicsDetectionJob> =
  s.enumOf<XAmzTargetDescribeTopicsDetectionJob>(XAmzTargetDescribeTopicsDetectionJob);
