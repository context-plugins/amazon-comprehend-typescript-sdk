import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the targeted sentiment detection job. If the status is FAILED, the Messages
 * field shows the reason for the failure.
 */
export const JobStatusTargetedSentimentDetectionJobProperties = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusTargetedSentimentDetectionJobProperties =
  | (typeof JobStatusTargetedSentimentDetectionJobProperties)[keyof typeof JobStatusTargetedSentimentDetectionJobProperties]
  | (string & {});

export const jobStatusTargetedSentimentDetectionJobPropertiesSchema: EnumSchema<JobStatusTargetedSentimentDetectionJobProperties> =
  s.enumOf<JobStatusTargetedSentimentDetectionJobProperties>(
    JobStatusTargetedSentimentDetectionJobProperties,
  );
