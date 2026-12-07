import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListFlywheels = {
  Comprehend20171127ListFlywheels: "Comprehend_20171127.ListFlywheels",
} as const;
export type XAmzTargetListFlywheels =
  | (typeof XAmzTargetListFlywheels)[keyof typeof XAmzTargetListFlywheels]
  | (string & {});

export const xAmzTargetListFlywheelsSchema: EnumSchema<XAmzTargetListFlywheels> =
  s.enumOf<XAmzTargetListFlywheels>(XAmzTargetListFlywheels);
