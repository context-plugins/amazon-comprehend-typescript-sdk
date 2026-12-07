import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDocumentClassifier = {
  Comprehend20171127DeleteDocumentClassifier: "Comprehend_20171127.DeleteDocumentClassifier",
} as const;
export type XAmzTargetDeleteDocumentClassifier =
  | (typeof XAmzTargetDeleteDocumentClassifier)[keyof typeof XAmzTargetDeleteDocumentClassifier]
  | (string & {});

export const xAmzTargetDeleteDocumentClassifierSchema: EnumSchema<XAmzTargetDeleteDocumentClassifier> =
  s.enumOf<XAmzTargetDeleteDocumentClassifier>(XAmzTargetDeleteDocumentClassifier);
