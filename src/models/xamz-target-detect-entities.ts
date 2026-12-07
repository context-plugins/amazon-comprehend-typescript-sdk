import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDetectEntities = {
  Comprehend20171127DetectEntities: "Comprehend_20171127.DetectEntities",
} as const;
export type XAmzTargetDetectEntities =
  | (typeof XAmzTargetDetectEntities)[keyof typeof XAmzTargetDetectEntities]
  | (string & {});

export const xAmzTargetDetectEntitiesSchema: EnumSchema<XAmzTargetDetectEntities> =
  s.enumOf<XAmzTargetDetectEntities>(XAmzTargetDetectEntities);
