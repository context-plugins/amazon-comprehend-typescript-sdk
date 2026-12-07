import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartEventsDetectionJob = {
  Comprehend20171127StartEventsDetectionJob: "Comprehend_20171127.StartEventsDetectionJob",
} as const;
export type XAmzTargetStartEventsDetectionJob =
  | (typeof XAmzTargetStartEventsDetectionJob)[keyof typeof XAmzTargetStartEventsDetectionJob]
  | (string & {});

export const xAmzTargetStartEventsDetectionJobSchema: EnumSchema<XAmzTargetStartEventsDetectionJob> =
  s.enumOf<XAmzTargetStartEventsDetectionJob>(XAmzTargetStartEventsDetectionJob);
