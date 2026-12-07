import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateDocumentClassifier = {
  Comprehend20171127CreateDocumentClassifier: "Comprehend_20171127.CreateDocumentClassifier",
} as const;
export type XAmzTargetCreateDocumentClassifier =
  | (typeof XAmzTargetCreateDocumentClassifier)[keyof typeof XAmzTargetCreateDocumentClassifier]
  | (string & {});

export const xAmzTargetCreateDocumentClassifierSchema: EnumSchema<XAmzTargetCreateDocumentClassifier> =
  s.enumOf<XAmzTargetCreateDocumentClassifier>(XAmzTargetCreateDocumentClassifier);
