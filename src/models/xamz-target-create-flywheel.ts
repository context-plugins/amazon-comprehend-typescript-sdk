import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateFlywheel = {
  Comprehend20171127CreateFlywheel: "Comprehend_20171127.CreateFlywheel",
} as const;
export type XAmzTargetCreateFlywheel =
  | (typeof XAmzTargetCreateFlywheel)[keyof typeof XAmzTargetCreateFlywheel]
  | (string & {});

export const xAmzTargetCreateFlywheelSchema: EnumSchema<XAmzTargetCreateFlywheel> =
  s.enumOf<XAmzTargetCreateFlywheel>(XAmzTargetCreateFlywheel);
