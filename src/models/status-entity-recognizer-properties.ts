import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Provides the status of the entity recognizer. */
export const StatusEntityRecognizerProperties = {
  Submitted: "SUBMITTED",
  Training: "TRAINING",
  Deleting: "DELETING",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
  InError: "IN_ERROR",
  Trained: "TRAINED",
  TrainedWithWarning: "TRAINED_WITH_WARNING",
} as const;
export type StatusEntityRecognizerProperties =
  | (typeof StatusEntityRecognizerProperties)[keyof typeof StatusEntityRecognizerProperties]
  | (string & {});

export const statusEntityRecognizerPropertiesSchema: EnumSchema<StatusEntityRecognizerProperties> =
  s.enumOf<StatusEntityRecognizerProperties>(StatusEntityRecognizerProperties);
