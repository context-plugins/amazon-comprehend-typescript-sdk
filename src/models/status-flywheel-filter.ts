import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter the flywheels based on the flywheel status. */
export const StatusFlywheelFilter = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Failed: "FAILED",
} as const;
export type StatusFlywheelFilter =
  | (typeof StatusFlywheelFilter)[keyof typeof StatusFlywheelFilter]
  | (string & {});

export const statusFlywheelFilterSchema: EnumSchema<StatusFlywheelFilter> =
  s.enumOf<StatusFlywheelFilter>(StatusFlywheelFilter);
