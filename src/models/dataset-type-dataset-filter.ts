import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter the datasets based on the dataset type. */
export const DatasetTypeDatasetFilter = {
  Train: "TRAIN",
  Test: "TEST",
} as const;
export type DatasetTypeDatasetFilter =
  | (typeof DatasetTypeDatasetFilter)[keyof typeof DatasetTypeDatasetFilter]
  | (string & {});

export const datasetTypeDatasetFilterSchema: EnumSchema<DatasetTypeDatasetFilter> =
  s.enumOf<DatasetTypeDatasetFilter>(DatasetTypeDatasetFilter);
