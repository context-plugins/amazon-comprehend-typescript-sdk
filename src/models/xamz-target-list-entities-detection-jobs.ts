import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListEntitiesDetectionJobs = {
  Comprehend20171127ListEntitiesDetectionJobs: "Comprehend_20171127.ListEntitiesDetectionJobs",
} as const;
export type XAmzTargetListEntitiesDetectionJobs =
  | (typeof XAmzTargetListEntitiesDetectionJobs)[keyof typeof XAmzTargetListEntitiesDetectionJobs]
  | (string & {});

export const xAmzTargetListEntitiesDetectionJobsSchema: EnumSchema<XAmzTargetListEntitiesDetectionJobs> =
  s.enumOf<XAmzTargetListEntitiesDetectionJobs>(XAmzTargetListEntitiesDetectionJobs);
