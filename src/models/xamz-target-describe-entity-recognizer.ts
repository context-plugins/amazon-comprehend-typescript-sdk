import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEntityRecognizer = {
  Comprehend20171127DescribeEntityRecognizer: "Comprehend_20171127.DescribeEntityRecognizer",
} as const;
export type XAmzTargetDescribeEntityRecognizer =
  | (typeof XAmzTargetDescribeEntityRecognizer)[keyof typeof XAmzTargetDescribeEntityRecognizer]
  | (string & {});

export const xAmzTargetDescribeEntityRecognizerSchema: EnumSchema<XAmzTargetDescribeEntityRecognizer> =
  s.enumOf<XAmzTargetDescribeEntityRecognizer>(XAmzTargetDescribeEntityRecognizer);
