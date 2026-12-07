import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the topic detection job. If the status is Failed, the reason for the
 * failure is shown in the Message field.
 */
export const JobStatusTopicsDetectionJobProperties = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusTopicsDetectionJobProperties =
  | (typeof JobStatusTopicsDetectionJobProperties)[keyof typeof JobStatusTopicsDetectionJobProperties]
  | (string & {});

export const jobStatusTopicsDetectionJobPropertiesSchema: EnumSchema<JobStatusTopicsDetectionJobProperties> =
  s.enumOf<JobStatusTopicsDetectionJobProperties>(JobStatusTopicsDetectionJobProperties);
