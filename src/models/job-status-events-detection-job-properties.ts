import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the events detection job. */
export const JobStatusEventsDetectionJobProperties = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusEventsDetectionJobProperties =
  | (typeof JobStatusEventsDetectionJobProperties)[keyof typeof JobStatusEventsDetectionJobProperties]
  | (string & {});

export const jobStatusEventsDetectionJobPropertiesSchema: EnumSchema<JobStatusEventsDetectionJobProperties> =
  s.enumOf<JobStatusEventsDetectionJobProperties>(JobStatusEventsDetectionJobProperties);
