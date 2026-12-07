import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTagResource = {
  Comprehend20171127TagResource: "Comprehend_20171127.TagResource",
} as const;
export type XAmzTargetTagResource =
  | (typeof XAmzTargetTagResource)[keyof typeof XAmzTargetTagResource]
  | (string & {});

export const xAmzTargetTagResourceSchema: EnumSchema<XAmzTargetTagResource> =
  s.enumOf<XAmzTargetTagResource>(XAmzTargetTagResource);
