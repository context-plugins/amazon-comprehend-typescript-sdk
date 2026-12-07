import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Either STOP_REQUESTED if the job is currently running, or STOPPED if the job was previously
 * stopped with the StopEntitiesDetectionJob operation.
 */
export const JobStatusStopEntitiesDetectionJobResponse = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusStopEntitiesDetectionJobResponse =
  | (typeof JobStatusStopEntitiesDetectionJobResponse)[keyof typeof JobStatusStopEntitiesDetectionJobResponse]
  | (string & {});

export const jobStatusStopEntitiesDetectionJobResponseSchema: EnumSchema<JobStatusStopEntitiesDetectionJobResponse> =
  s.enumOf<JobStatusStopEntitiesDetectionJobResponse>(JobStatusStopEntitiesDetectionJobResponse);
