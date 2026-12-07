import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the PII entities detection job. */
export const JobStatusStopPiiEntitiesDetectionJobResponse = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusStopPiiEntitiesDetectionJobResponse =
  | (typeof JobStatusStopPiiEntitiesDetectionJobResponse)[keyof typeof JobStatusStopPiiEntitiesDetectionJobResponse]
  | (string & {});

export const jobStatusStopPiiEntitiesDetectionJobResponseSchema: EnumSchema<JobStatusStopPiiEntitiesDetectionJobResponse> =
  s.enumOf<JobStatusStopPiiEntitiesDetectionJobResponse>(JobStatusStopPiiEntitiesDetectionJobResponse);
