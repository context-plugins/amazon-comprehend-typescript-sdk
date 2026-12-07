import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPiiEntitiesDetectionJobs = {
  Comprehend20171127ListPiiEntitiesDetectionJobs: "Comprehend_20171127.ListPiiEntitiesDetectionJobs",
} as const;
export type XAmzTargetListPiiEntitiesDetectionJobs =
  | (typeof XAmzTargetListPiiEntitiesDetectionJobs)[keyof typeof XAmzTargetListPiiEntitiesDetectionJobs]
  | (string & {});

export const xAmzTargetListPiiEntitiesDetectionJobsSchema: EnumSchema<XAmzTargetListPiiEntitiesDetectionJobs> =
  s.enumOf<XAmzTargetListPiiEntitiesDetectionJobs>(XAmzTargetListPiiEntitiesDetectionJobs);
