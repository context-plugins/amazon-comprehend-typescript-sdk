import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeResourcePolicy = {
  Comprehend20171127DescribeResourcePolicy: "Comprehend_20171127.DescribeResourcePolicy",
} as const;
export type XAmzTargetDescribeResourcePolicy =
  | (typeof XAmzTargetDescribeResourcePolicy)[keyof typeof XAmzTargetDescribeResourcePolicy]
  | (string & {});

export const xAmzTargetDescribeResourcePolicySchema: EnumSchema<XAmzTargetDescribeResourcePolicy> =
  s.enumOf<XAmzTargetDescribeResourcePolicy>(XAmzTargetDescribeResourcePolicy);
