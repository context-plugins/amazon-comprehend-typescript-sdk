import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEndpoint = {
  Comprehend20171127DescribeEndpoint: "Comprehend_20171127.DescribeEndpoint",
} as const;
export type XAmzTargetDescribeEndpoint =
  | (typeof XAmzTargetDescribeEndpoint)[keyof typeof XAmzTargetDescribeEndpoint]
  | (string & {});

export const xAmzTargetDescribeEndpointSchema: EnumSchema<XAmzTargetDescribeEndpoint> =
  s.enumOf<XAmzTargetDescribeEndpoint>(XAmzTargetDescribeEndpoint);
