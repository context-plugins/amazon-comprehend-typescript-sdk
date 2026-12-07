import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the flywheel iteration. */
export const StatusFlywheelIterationProperties = {
  Training: "TRAINING",
  Evaluating: "EVALUATING",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type StatusFlywheelIterationProperties =
  | (typeof StatusFlywheelIterationProperties)[keyof typeof StatusFlywheelIterationProperties]
  | (string & {});

export const statusFlywheelIterationPropertiesSchema: EnumSchema<StatusFlywheelIterationProperties> =
  s.enumOf<StatusFlywheelIterationProperties>(StatusFlywheelIterationProperties);
