import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the flywheel. */
export const StatusActive = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Failed: "FAILED",
} as const;
export type StatusActive = (typeof StatusActive)[keyof typeof StatusActive] | (string & {});

export const statusActiveSchema: EnumSchema<StatusActive> = s.enumOf<StatusActive>(StatusActive);
