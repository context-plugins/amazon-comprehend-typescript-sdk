import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Provides the status of the latest entity recognizer version. */
export const LatestVersionStatusEntityRecognizerSummary = {
  Submitted: "SUBMITTED",
  Training: "TRAINING",
  Deleting: "DELETING",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
  InError: "IN_ERROR",
  Trained: "TRAINED",
  TrainedWithWarning: "TRAINED_WITH_WARNING",
} as const;
export type LatestVersionStatusEntityRecognizerSummary =
  | (typeof LatestVersionStatusEntityRecognizerSummary)[keyof typeof LatestVersionStatusEntityRecognizerSummary]
  | (string & {});

export const latestVersionStatusEntityRecognizerSummarySchema: EnumSchema<LatestVersionStatusEntityRecognizerSummary> =
  s.enumOf<LatestVersionStatusEntityRecognizerSummary>(LatestVersionStatusEntityRecognizerSummary);
