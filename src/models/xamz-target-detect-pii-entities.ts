import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDetectPiiEntities = {
  Comprehend20171127DetectPiiEntities: "Comprehend_20171127.DetectPiiEntities",
} as const;
export type XAmzTargetDetectPiiEntities =
  | (typeof XAmzTargetDetectPiiEntities)[keyof typeof XAmzTargetDetectPiiEntities]
  | (string & {});

export const xAmzTargetDetectPiiEntitiesSchema: EnumSchema<XAmzTargetDetectPiiEntities> =
  s.enumOf<XAmzTargetDetectPiiEntities>(XAmzTargetDetectPiiEntities);
