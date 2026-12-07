import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDetectToxicContent = {
  Comprehend20171127DetectToxicContent: "Comprehend_20171127.DetectToxicContent",
} as const;
export type XAmzTargetDetectToxicContent =
  | (typeof XAmzTargetDetectToxicContent)[keyof typeof XAmzTargetDetectToxicContent]
  | (string & {});

export const xAmzTargetDetectToxicContentSchema: EnumSchema<XAmzTargetDetectToxicContent> =
  s.enumOf<XAmzTargetDetectToxicContent>(XAmzTargetDetectToxicContent);
