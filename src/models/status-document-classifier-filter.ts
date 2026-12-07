import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filters the list of classifiers based on status. */
export const StatusDocumentClassifierFilter = {
  Submitted: "SUBMITTED",
  Training: "TRAINING",
  Deleting: "DELETING",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
  InError: "IN_ERROR",
  Trained: "TRAINED",
  TrainedWithWarning: "TRAINED_WITH_WARNING",
} as const;
export type StatusDocumentClassifierFilter =
  | (typeof StatusDocumentClassifierFilter)[keyof typeof StatusDocumentClassifierFilter]
  | (string & {});

export const statusDocumentClassifierFilterSchema: EnumSchema<StatusDocumentClassifierFilter> =
  s.enumOf<StatusDocumentClassifierFilter>(StatusDocumentClassifierFilter);
