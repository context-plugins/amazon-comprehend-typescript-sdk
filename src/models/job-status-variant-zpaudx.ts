import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the events detection job. */
export const JobStatusVariantZpaudx = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusVariantZpaudx =
  | (typeof JobStatusVariantZpaudx)[keyof typeof JobStatusVariantZpaudx]
  | (string & {});

export const jobStatusVariantZpaudxSchema: EnumSchema<JobStatusVariantZpaudx> =
  s.enumOf<JobStatusVariantZpaudx>(JobStatusVariantZpaudx);
