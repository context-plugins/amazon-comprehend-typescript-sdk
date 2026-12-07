import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDocumentClassifier = {
  Comprehend20171127DescribeDocumentClassifier: "Comprehend_20171127.DescribeDocumentClassifier",
} as const;
export type XAmzTargetDescribeDocumentClassifier =
  | (typeof XAmzTargetDescribeDocumentClassifier)[keyof typeof XAmzTargetDescribeDocumentClassifier]
  | (string & {});

export const xAmzTargetDescribeDocumentClassifierSchema: EnumSchema<XAmzTargetDescribeDocumentClassifier> =
  s.enumOf<XAmzTargetDescribeDocumentClassifier>(XAmzTargetDescribeDocumentClassifier);
