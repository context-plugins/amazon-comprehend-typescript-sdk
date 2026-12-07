import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopPiiEntitiesDetectionJob = {
  Comprehend20171127StopPiiEntitiesDetectionJob: "Comprehend_20171127.StopPiiEntitiesDetectionJob",
} as const;
export type XAmzTargetStopPiiEntitiesDetectionJob =
  | (typeof XAmzTargetStopPiiEntitiesDetectionJob)[keyof typeof XAmzTargetStopPiiEntitiesDetectionJob]
  | (string & {});

export const xAmzTargetStopPiiEntitiesDetectionJobSchema: EnumSchema<XAmzTargetStopPiiEntitiesDetectionJob> =
  s.enumOf<XAmzTargetStopPiiEntitiesDetectionJob>(XAmzTargetStopPiiEntitiesDetectionJob);
