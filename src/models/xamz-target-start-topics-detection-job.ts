import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartTopicsDetectionJob = {
  Comprehend20171127StartTopicsDetectionJob: "Comprehend_20171127.StartTopicsDetectionJob",
} as const;
export type XAmzTargetStartTopicsDetectionJob =
  | (typeof XAmzTargetStartTopicsDetectionJob)[keyof typeof XAmzTargetStartTopicsDetectionJob]
  | (string & {});

export const xAmzTargetStartTopicsDetectionJobSchema: EnumSchema<XAmzTargetStartTopicsDetectionJob> =
  s.enumOf<XAmzTargetStartTopicsDetectionJob>(XAmzTargetStartTopicsDetectionJob);
