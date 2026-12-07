import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTopicsDetectionJobs = {
  Comprehend20171127ListTopicsDetectionJobs: "Comprehend_20171127.ListTopicsDetectionJobs",
} as const;
export type XAmzTargetListTopicsDetectionJobs =
  | (typeof XAmzTargetListTopicsDetectionJobs)[keyof typeof XAmzTargetListTopicsDetectionJobs]
  | (string & {});

export const xAmzTargetListTopicsDetectionJobsSchema: EnumSchema<XAmzTargetListTopicsDetectionJobs> =
  s.enumOf<XAmzTargetListTopicsDetectionJobs>(XAmzTargetListTopicsDetectionJobs);
