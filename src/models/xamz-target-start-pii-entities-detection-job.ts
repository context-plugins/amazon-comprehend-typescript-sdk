import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartPiiEntitiesDetectionJob = {
  Comprehend20171127StartPiiEntitiesDetectionJob: "Comprehend_20171127.StartPiiEntitiesDetectionJob",
} as const;
export type XAmzTargetStartPiiEntitiesDetectionJob =
  | (typeof XAmzTargetStartPiiEntitiesDetectionJob)[keyof typeof XAmzTargetStartPiiEntitiesDetectionJob]
  | (string & {});

export const xAmzTargetStartPiiEntitiesDetectionJobSchema: EnumSchema<XAmzTargetStartPiiEntitiesDetectionJob> =
  s.enumOf<XAmzTargetStartPiiEntitiesDetectionJob>(XAmzTargetStartPiiEntitiesDetectionJob);
