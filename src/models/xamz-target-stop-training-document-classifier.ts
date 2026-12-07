import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopTrainingDocumentClassifier = {
  Comprehend20171127StopTrainingDocumentClassifier: "Comprehend_20171127.StopTrainingDocumentClassifier",
} as const;
export type XAmzTargetStopTrainingDocumentClassifier =
  | (typeof XAmzTargetStopTrainingDocumentClassifier)[keyof typeof XAmzTargetStopTrainingDocumentClassifier]
  | (string & {});

export const xAmzTargetStopTrainingDocumentClassifierSchema: EnumSchema<XAmzTargetStopTrainingDocumentClassifier> =
  s.enumOf<XAmzTargetStopTrainingDocumentClassifier>(XAmzTargetStopTrainingDocumentClassifier);
