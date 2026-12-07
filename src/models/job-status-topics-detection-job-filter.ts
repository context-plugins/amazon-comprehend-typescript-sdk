import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Filters the list of topic detection jobs based on job status. Returns only jobs with the
 * specified status.
 */
export const JobStatusTopicsDetectionJobFilter = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusTopicsDetectionJobFilter =
  | (typeof JobStatusTopicsDetectionJobFilter)[keyof typeof JobStatusTopicsDetectionJobFilter]
  | (string & {});

export const jobStatusTopicsDetectionJobFilterSchema: EnumSchema<JobStatusTopicsDetectionJobFilter> =
  s.enumOf<JobStatusTopicsDetectionJobFilter>(JobStatusTopicsDetectionJobFilter);
