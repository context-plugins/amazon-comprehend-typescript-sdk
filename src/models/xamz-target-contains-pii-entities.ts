import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetContainsPiiEntities = {
  Comprehend20171127ContainsPiiEntities: "Comprehend_20171127.ContainsPiiEntities",
} as const;
export type XAmzTargetContainsPiiEntities =
  | (typeof XAmzTargetContainsPiiEntities)[keyof typeof XAmzTargetContainsPiiEntities]
  | (string & {});

export const xAmzTargetContainsPiiEntitiesSchema: EnumSchema<XAmzTargetContainsPiiEntities> =
  s.enumOf<XAmzTargetContainsPiiEntities>(XAmzTargetContainsPiiEntities);
