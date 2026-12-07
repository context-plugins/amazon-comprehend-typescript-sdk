import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListEndpoints = {
  Comprehend20171127ListEndpoints: "Comprehend_20171127.ListEndpoints",
} as const;
export type XAmzTargetListEndpoints =
  | (typeof XAmzTargetListEndpoints)[keyof typeof XAmzTargetListEndpoints]
  | (string & {});

export const xAmzTargetListEndpointsSchema: EnumSchema<XAmzTargetListEndpoints> =
  s.enumOf<XAmzTargetListEndpoints>(XAmzTargetListEndpoints);
