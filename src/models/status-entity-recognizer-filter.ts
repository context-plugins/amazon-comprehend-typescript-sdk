import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of an entity recognizer. */
export const StatusEntityRecognizerFilter = {
  Submitted: "SUBMITTED",
  Training: "TRAINING",
  Deleting: "DELETING",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
  InError: "IN_ERROR",
  Trained: "TRAINED",
  TrainedWithWarning: "TRAINED_WITH_WARNING",
} as const;
export type StatusEntityRecognizerFilter =
  | (typeof StatusEntityRecognizerFilter)[keyof typeof StatusEntityRecognizerFilter]
  | (string & {});

export const statusEntityRecognizerFilterSchema: EnumSchema<StatusEntityRecognizerFilter> =
  s.enumOf<StatusEntityRecognizerFilter>(StatusEntityRecognizerFilter);
