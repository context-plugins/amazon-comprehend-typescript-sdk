import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the key phrases detection job. If the status is FAILED, the Message field
 * shows the reason for the failure.
 */
export const JobStatusKeyPhrasesDetectionJobProperties = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusKeyPhrasesDetectionJobProperties =
  | (typeof JobStatusKeyPhrasesDetectionJobProperties)[keyof typeof JobStatusKeyPhrasesDetectionJobProperties]
  | (string & {});

export const jobStatusKeyPhrasesDetectionJobPropertiesSchema: EnumSchema<JobStatusKeyPhrasesDetectionJobProperties> =
  s.enumOf<JobStatusKeyPhrasesDetectionJobProperties>(JobStatusKeyPhrasesDetectionJobProperties);
