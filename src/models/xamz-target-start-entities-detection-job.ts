import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartEntitiesDetectionJob = {
  Comprehend20171127StartEntitiesDetectionJob: "Comprehend_20171127.StartEntitiesDetectionJob",
} as const;
export type XAmzTargetStartEntitiesDetectionJob =
  | (typeof XAmzTargetStartEntitiesDetectionJob)[keyof typeof XAmzTargetStartEntitiesDetectionJob]
  | (string & {});

export const xAmzTargetStartEntitiesDetectionJobSchema: EnumSchema<XAmzTargetStartEntitiesDetectionJob> =
  s.enumOf<XAmzTargetStartEntitiesDetectionJob>(XAmzTargetStartEntitiesDetectionJob);
