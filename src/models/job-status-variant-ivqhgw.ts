import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Either STOP_REQUESTED if the job is currently running, or STOPPED if the job was previously
 * stopped with the StopSentimentDetectionJob operation.
 */
export const JobStatusVariantIvqhgw = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusVariantIvqhgw =
  | (typeof JobStatusVariantIvqhgw)[keyof typeof JobStatusVariantIvqhgw]
  | (string & {});

export const jobStatusVariantIvqhgwSchema: EnumSchema<JobStatusVariantIvqhgw> =
  s.enumOf<JobStatusVariantIvqhgw>(JobStatusVariantIvqhgw);
