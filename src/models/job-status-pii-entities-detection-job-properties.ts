import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the PII entities detection job. If the status is FAILED, the Message field
 * shows the reason for the failure.
 */
export const JobStatusPiiEntitiesDetectionJobProperties = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusPiiEntitiesDetectionJobProperties =
  | (typeof JobStatusPiiEntitiesDetectionJobProperties)[keyof typeof JobStatusPiiEntitiesDetectionJobProperties]
  | (string & {});

export const jobStatusPiiEntitiesDetectionJobPropertiesSchema: EnumSchema<JobStatusPiiEntitiesDetectionJobProperties> =
  s.enumOf<JobStatusPiiEntitiesDetectionJobProperties>(JobStatusPiiEntitiesDetectionJobProperties);
