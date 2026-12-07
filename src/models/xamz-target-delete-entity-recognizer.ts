import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteEntityRecognizer = {
  Comprehend20171127DeleteEntityRecognizer: "Comprehend_20171127.DeleteEntityRecognizer",
} as const;
export type XAmzTargetDeleteEntityRecognizer =
  | (typeof XAmzTargetDeleteEntityRecognizer)[keyof typeof XAmzTargetDeleteEntityRecognizer]
  | (string & {});

export const xAmzTargetDeleteEntityRecognizerSchema: EnumSchema<XAmzTargetDeleteEntityRecognizer> =
  s.enumOf<XAmzTargetDeleteEntityRecognizer>(XAmzTargetDeleteEntityRecognizer);
