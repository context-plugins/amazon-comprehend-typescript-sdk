import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDocumentClassificationJob = {
  Comprehend20171127DescribeDocumentClassificationJob:
    "Comprehend_20171127.DescribeDocumentClassificationJob",
} as const;
export type XAmzTargetDescribeDocumentClassificationJob =
  | (typeof XAmzTargetDescribeDocumentClassificationJob)[keyof typeof XAmzTargetDescribeDocumentClassificationJob]
  | (string & {});

export const xAmzTargetDescribeDocumentClassificationJobSchema: EnumSchema<XAmzTargetDescribeDocumentClassificationJob> =
  s.enumOf<XAmzTargetDescribeDocumentClassificationJob>(XAmzTargetDescribeDocumentClassificationJob);
