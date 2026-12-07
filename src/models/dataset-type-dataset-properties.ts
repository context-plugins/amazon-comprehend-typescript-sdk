import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The dataset type (training data or test data). */
export const DatasetTypeDatasetProperties = {
  Train: "TRAIN",
  Test: "TEST",
} as const;
export type DatasetTypeDatasetProperties =
  | (typeof DatasetTypeDatasetProperties)[keyof typeof DatasetTypeDatasetProperties]
  | (string & {});

export const datasetTypeDatasetPropertiesSchema: EnumSchema<DatasetTypeDatasetProperties> =
  s.enumOf<DatasetTypeDatasetProperties>(DatasetTypeDatasetProperties);
