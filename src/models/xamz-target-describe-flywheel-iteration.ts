import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFlywheelIteration = {
  Comprehend20171127DescribeFlywheelIteration: "Comprehend_20171127.DescribeFlywheelIteration",
} as const;
export type XAmzTargetDescribeFlywheelIteration =
  | (typeof XAmzTargetDescribeFlywheelIteration)[keyof typeof XAmzTargetDescribeFlywheelIteration]
  | (string & {});

export const xAmzTargetDescribeFlywheelIterationSchema: EnumSchema<XAmzTargetDescribeFlywheelIteration> =
  s.enumOf<XAmzTargetDescribeFlywheelIteration>(XAmzTargetDescribeFlywheelIteration);
