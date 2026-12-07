import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the job. */
export const JobStatusStartPiiEntitiesDetectionJobResponse = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusStartPiiEntitiesDetectionJobResponse =
  | (typeof JobStatusStartPiiEntitiesDetectionJobResponse)[keyof typeof JobStatusStartPiiEntitiesDetectionJobResponse]
  | (string & {});

export const jobStatusStartPiiEntitiesDetectionJobResponseSchema: EnumSchema<JobStatusStartPiiEntitiesDetectionJobResponse> =
  s.enumOf<JobStatusStartPiiEntitiesDetectionJobResponse>(JobStatusStartPiiEntitiesDetectionJobResponse);
