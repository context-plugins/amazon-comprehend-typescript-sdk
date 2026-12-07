import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopEventsDetectionJob = {
  Comprehend20171127StopEventsDetectionJob: "Comprehend_20171127.StopEventsDetectionJob",
} as const;
export type XAmzTargetStopEventsDetectionJob =
  | (typeof XAmzTargetStopEventsDetectionJob)[keyof typeof XAmzTargetStopEventsDetectionJob]
  | (string & {});

export const xAmzTargetStopEventsDetectionJobSchema: EnumSchema<XAmzTargetStopEventsDetectionJob> =
  s.enumOf<XAmzTargetStopEventsDetectionJob>(XAmzTargetStopEventsDetectionJob);
