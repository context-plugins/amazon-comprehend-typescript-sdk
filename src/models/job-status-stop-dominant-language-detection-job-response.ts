import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Either STOP_REQUESTED if the job is currently running, or STOPPED if the job was previously
 * stopped with the StopDominantLanguageDetectionJob operation.
 */
export const JobStatusStopDominantLanguageDetectionJobResponse = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusStopDominantLanguageDetectionJobResponse =
  | (typeof JobStatusStopDominantLanguageDetectionJobResponse)[keyof typeof JobStatusStopDominantLanguageDetectionJobResponse]
  | (string & {});

export const jobStatusStopDominantLanguageDetectionJobResponseSchema: EnumSchema<JobStatusStopDominantLanguageDetectionJobResponse> =
  s.enumOf<JobStatusStopDominantLanguageDetectionJobResponse>(
    JobStatusStopDominantLanguageDetectionJobResponse,
  );
