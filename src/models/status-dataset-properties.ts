import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The dataset status. While the system creates the dataset, the status is CREATING. When the
 * dataset is ready to use, the status changes to COMPLETED.
 */
export const StatusDatasetProperties = {
  Creating: "CREATING",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type StatusDatasetProperties =
  | (typeof StatusDatasetProperties)[keyof typeof StatusDatasetProperties]
  | (string & {});

export const statusDatasetPropertiesSchema: EnumSchema<StatusDatasetProperties> =
  s.enumOf<StatusDatasetProperties>(StatusDatasetProperties);
