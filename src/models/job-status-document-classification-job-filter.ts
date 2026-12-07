import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filters the list based on job status. Returns only jobs with the specified status. */
export const JobStatusDocumentClassificationJobFilter = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusDocumentClassificationJobFilter =
  | (typeof JobStatusDocumentClassificationJobFilter)[keyof typeof JobStatusDocumentClassificationJobFilter]
  | (string & {});

export const jobStatusDocumentClassificationJobFilterSchema: EnumSchema<JobStatusDocumentClassificationJobFilter> =
  s.enumOf<JobStatusDocumentClassificationJobFilter>(JobStatusDocumentClassificationJobFilter);
