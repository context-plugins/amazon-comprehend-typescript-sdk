import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Either STOP_REQUESTED if the job is currently running, or STOPPED if the job was previously
 * stopped with the StopKeyPhrasesDetectionJob operation.
 */
export const JobStatusStopKeyPhrasesDetectionJobResponse = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusStopKeyPhrasesDetectionJobResponse =
  | (typeof JobStatusStopKeyPhrasesDetectionJobResponse)[keyof typeof JobStatusStopKeyPhrasesDetectionJobResponse]
  | (string & {});

export const jobStatusStopKeyPhrasesDetectionJobResponseSchema: EnumSchema<JobStatusStopKeyPhrasesDetectionJobResponse> =
  s.enumOf<JobStatusStopKeyPhrasesDetectionJobResponse>(JobStatusStopKeyPhrasesDetectionJobResponse);
