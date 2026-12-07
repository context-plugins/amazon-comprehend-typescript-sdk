import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFlywheel = {
  Comprehend20171127DescribeFlywheel: "Comprehend_20171127.DescribeFlywheel",
} as const;
export type XAmzTargetDescribeFlywheel =
  | (typeof XAmzTargetDescribeFlywheel)[keyof typeof XAmzTargetDescribeFlywheel]
  | (string & {});

export const xAmzTargetDescribeFlywheelSchema: EnumSchema<XAmzTargetDescribeFlywheel> =
  s.enumOf<XAmzTargetDescribeFlywheel>(XAmzTargetDescribeFlywheel);
