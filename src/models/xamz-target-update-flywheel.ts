import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateFlywheel = {
  Comprehend20171127UpdateFlywheel: "Comprehend_20171127.UpdateFlywheel",
} as const;
export type XAmzTargetUpdateFlywheel =
  | (typeof XAmzTargetUpdateFlywheel)[keyof typeof XAmzTargetUpdateFlywheel]
  | (string & {});

export const xAmzTargetUpdateFlywheelSchema: EnumSchema<XAmzTargetUpdateFlywheel> =
  s.enumOf<XAmzTargetUpdateFlywheel>(XAmzTargetUpdateFlywheel);
