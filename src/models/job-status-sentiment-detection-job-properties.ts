import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the sentiment detection job. If the status is FAILED, the Messages field
 * shows the reason for the failure.
 */
export const JobStatusSentimentDetectionJobProperties = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusSentimentDetectionJobProperties =
  | (typeof JobStatusSentimentDetectionJobProperties)[keyof typeof JobStatusSentimentDetectionJobProperties]
  | (string & {});

export const jobStatusSentimentDetectionJobPropertiesSchema: EnumSchema<JobStatusSentimentDetectionJobProperties> =
  s.enumOf<JobStatusSentimentDetectionJobProperties>(JobStatusSentimentDetectionJobProperties);
