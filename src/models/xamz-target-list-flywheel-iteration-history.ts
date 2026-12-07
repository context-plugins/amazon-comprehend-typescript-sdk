import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListFlywheelIterationHistory = {
  Comprehend20171127ListFlywheelIterationHistory: "Comprehend_20171127.ListFlywheelIterationHistory",
} as const;
export type XAmzTargetListFlywheelIterationHistory =
  | (typeof XAmzTargetListFlywheelIterationHistory)[keyof typeof XAmzTargetListFlywheelIterationHistory]
  | (string & {});

export const xAmzTargetListFlywheelIterationHistorySchema: EnumSchema<XAmzTargetListFlywheelIterationHistory> =
  s.enumOf<XAmzTargetListFlywheelIterationHistory>(XAmzTargetListFlywheelIterationHistory);
