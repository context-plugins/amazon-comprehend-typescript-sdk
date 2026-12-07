import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateEntityRecognizer = {
  Comprehend20171127CreateEntityRecognizer: "Comprehend_20171127.CreateEntityRecognizer",
} as const;
export type XAmzTargetCreateEntityRecognizer =
  | (typeof XAmzTargetCreateEntityRecognizer)[keyof typeof XAmzTargetCreateEntityRecognizer]
  | (string & {});

export const xAmzTargetCreateEntityRecognizerSchema: EnumSchema<XAmzTargetCreateEntityRecognizer> =
  s.enumOf<XAmzTargetCreateEntityRecognizer>(XAmzTargetCreateEntityRecognizer);
