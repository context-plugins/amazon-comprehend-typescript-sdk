import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateDataset = {
  Comprehend20171127CreateDataset: "Comprehend_20171127.CreateDataset",
} as const;
export type XAmzTargetCreateDataset =
  | (typeof XAmzTargetCreateDataset)[keyof typeof XAmzTargetCreateDataset]
  | (string & {});

export const xAmzTargetCreateDatasetSchema: EnumSchema<XAmzTargetCreateDataset> =
  s.enumOf<XAmzTargetCreateDataset>(XAmzTargetCreateDataset);
