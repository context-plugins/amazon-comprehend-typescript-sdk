import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListEventsDetectionJobs = {
  Comprehend20171127ListEventsDetectionJobs: "Comprehend_20171127.ListEventsDetectionJobs",
} as const;
export type XAmzTargetListEventsDetectionJobs =
  | (typeof XAmzTargetListEventsDetectionJobs)[keyof typeof XAmzTargetListEventsDetectionJobs]
  | (string & {});

export const xAmzTargetListEventsDetectionJobsSchema: EnumSchema<XAmzTargetListEventsDetectionJobs> =
  s.enumOf<XAmzTargetListEventsDetectionJobs>(XAmzTargetListEventsDetectionJobs);
