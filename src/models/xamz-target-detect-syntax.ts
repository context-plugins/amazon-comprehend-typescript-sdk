import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDetectSyntax = {
  Comprehend20171127DetectSyntax: "Comprehend_20171127.DetectSyntax",
} as const;
export type XAmzTargetDetectSyntax =
  | (typeof XAmzTargetDetectSyntax)[keyof typeof XAmzTargetDetectSyntax]
  | (string & {});

export const xAmzTargetDetectSyntaxSchema: EnumSchema<XAmzTargetDetectSyntax> =
  s.enumOf<XAmzTargetDetectSyntax>(XAmzTargetDetectSyntax);
