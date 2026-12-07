import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEntitiesDetectionJob = {
  Comprehend20171127DescribeEntitiesDetectionJob: "Comprehend_20171127.DescribeEntitiesDetectionJob",
} as const;
export type XAmzTargetDescribeEntitiesDetectionJob =
  | (typeof XAmzTargetDescribeEntitiesDetectionJob)[keyof typeof XAmzTargetDescribeEntitiesDetectionJob]
  | (string & {});

export const xAmzTargetDescribeEntitiesDetectionJobSchema: EnumSchema<XAmzTargetDescribeEntitiesDetectionJob> =
  s.enumOf<XAmzTargetDescribeEntitiesDetectionJob>(XAmzTargetDescribeEntitiesDetectionJob);
