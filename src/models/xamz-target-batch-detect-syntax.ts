import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchDetectSyntax = {
  Comprehend20171127BatchDetectSyntax: "Comprehend_20171127.BatchDetectSyntax",
} as const;
export type XAmzTargetBatchDetectSyntax =
  | (typeof XAmzTargetBatchDetectSyntax)[keyof typeof XAmzTargetBatchDetectSyntax]
  | (string & {});

export const xAmzTargetBatchDetectSyntaxSchema: EnumSchema<XAmzTargetBatchDetectSyntax> =
  s.enumOf<XAmzTargetBatchDetectSyntax>(XAmzTargetBatchDetectSyntax);
