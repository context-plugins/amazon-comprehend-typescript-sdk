import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filters the list of jobs based on job status. Returns only jobs with the specified status. */
export const JobStatusVariantPislyf = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusVariantPislyf =
  | (typeof JobStatusVariantPislyf)[keyof typeof JobStatusVariantPislyf]
  | (string & {});

export const jobStatusVariantPislyfSchema: EnumSchema<JobStatusVariantPislyf> =
  s.enumOf<JobStatusVariantPislyf>(JobStatusVariantPislyf);
