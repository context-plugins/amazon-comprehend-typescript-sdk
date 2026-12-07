import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchDetectEntities = {
  Comprehend20171127BatchDetectEntities: "Comprehend_20171127.BatchDetectEntities",
} as const;
export type XAmzTargetBatchDetectEntities =
  | (typeof XAmzTargetBatchDetectEntities)[keyof typeof XAmzTargetBatchDetectEntities]
  | (string & {});

export const xAmzTargetBatchDetectEntitiesSchema: EnumSchema<XAmzTargetBatchDetectEntities> =
  s.enumOf<XAmzTargetBatchDetectEntities>(XAmzTargetBatchDetectEntities);
