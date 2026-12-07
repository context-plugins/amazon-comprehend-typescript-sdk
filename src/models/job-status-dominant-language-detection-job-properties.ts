import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the dominant language detection job. If the status is FAILED, the Message
 * field shows the reason for the failure.
 */
export const JobStatusDominantLanguageDetectionJobProperties = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusDominantLanguageDetectionJobProperties =
  | (typeof JobStatusDominantLanguageDetectionJobProperties)[keyof typeof JobStatusDominantLanguageDetectionJobProperties]
  | (string & {});

export const jobStatusDominantLanguageDetectionJobPropertiesSchema: EnumSchema<JobStatusDominantLanguageDetectionJobProperties> =
  s.enumOf<JobStatusDominantLanguageDetectionJobProperties>(JobStatusDominantLanguageDetectionJobProperties);
