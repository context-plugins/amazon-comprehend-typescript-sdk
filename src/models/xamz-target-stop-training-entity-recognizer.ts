import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopTrainingEntityRecognizer = {
  Comprehend20171127StopTrainingEntityRecognizer: "Comprehend_20171127.StopTrainingEntityRecognizer",
} as const;
export type XAmzTargetStopTrainingEntityRecognizer =
  | (typeof XAmzTargetStopTrainingEntityRecognizer)[keyof typeof XAmzTargetStopTrainingEntityRecognizer]
  | (string & {});

export const xAmzTargetStopTrainingEntityRecognizerSchema: EnumSchema<XAmzTargetStopTrainingEntityRecognizer> =
  s.enumOf<XAmzTargetStopTrainingEntityRecognizer>(XAmzTargetStopTrainingEntityRecognizer);
