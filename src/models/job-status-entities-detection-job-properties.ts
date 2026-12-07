import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the entities detection job. If the status is FAILED, the Message field
 * shows the reason for the failure.
 */
export const JobStatusEntitiesDetectionJobProperties = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusEntitiesDetectionJobProperties =
  | (typeof JobStatusEntitiesDetectionJobProperties)[keyof typeof JobStatusEntitiesDetectionJobProperties]
  | (string & {});

export const jobStatusEntitiesDetectionJobPropertiesSchema: EnumSchema<JobStatusEntitiesDetectionJobProperties> =
  s.enumOf<JobStatusEntitiesDetectionJobProperties>(JobStatusEntitiesDetectionJobProperties);
