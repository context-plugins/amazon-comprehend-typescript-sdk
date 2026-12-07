import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopEntitiesDetectionJob = {
  Comprehend20171127StopEntitiesDetectionJob: "Comprehend_20171127.StopEntitiesDetectionJob",
} as const;
export type XAmzTargetStopEntitiesDetectionJob =
  | (typeof XAmzTargetStopEntitiesDetectionJob)[keyof typeof XAmzTargetStopEntitiesDetectionJob]
  | (string & {});

export const xAmzTargetStopEntitiesDetectionJobSchema: EnumSchema<XAmzTargetStopEntitiesDetectionJob> =
  s.enumOf<XAmzTargetStopEntitiesDetectionJob>(XAmzTargetStopEntitiesDetectionJob);
