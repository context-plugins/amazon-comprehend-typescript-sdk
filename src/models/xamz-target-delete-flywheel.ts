import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteFlywheel = {
  Comprehend20171127DeleteFlywheel: "Comprehend_20171127.DeleteFlywheel",
} as const;
export type XAmzTargetDeleteFlywheel =
  | (typeof XAmzTargetDeleteFlywheel)[keyof typeof XAmzTargetDeleteFlywheel]
  | (string & {});

export const xAmzTargetDeleteFlywheelSchema: EnumSchema<XAmzTargetDeleteFlywheel> =
  s.enumOf<XAmzTargetDeleteFlywheel>(XAmzTargetDeleteFlywheel);
