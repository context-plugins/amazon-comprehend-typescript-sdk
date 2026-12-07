import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartFlywheelIteration = {
  Comprehend20171127StartFlywheelIteration: "Comprehend_20171127.StartFlywheelIteration",
} as const;
export type XAmzTargetStartFlywheelIteration =
  | (typeof XAmzTargetStartFlywheelIteration)[keyof typeof XAmzTargetStartFlywheelIteration]
  | (string & {});

export const xAmzTargetStartFlywheelIterationSchema: EnumSchema<XAmzTargetStartFlywheelIteration> =
  s.enumOf<XAmzTargetStartFlywheelIteration>(XAmzTargetStartFlywheelIteration);
