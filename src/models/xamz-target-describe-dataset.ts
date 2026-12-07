import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDataset = {
  Comprehend20171127DescribeDataset: "Comprehend_20171127.DescribeDataset",
} as const;
export type XAmzTargetDescribeDataset =
  | (typeof XAmzTargetDescribeDataset)[keyof typeof XAmzTargetDescribeDataset]
  | (string & {});

export const xAmzTargetDescribeDatasetSchema: EnumSchema<XAmzTargetDescribeDataset> =
  s.enumOf<XAmzTargetDescribeDataset>(XAmzTargetDescribeDataset);
