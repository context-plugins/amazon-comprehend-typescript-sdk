import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDocumentClassifiers = {
  Comprehend20171127ListDocumentClassifiers: "Comprehend_20171127.ListDocumentClassifiers",
} as const;
export type XAmzTargetListDocumentClassifiers =
  | (typeof XAmzTargetListDocumentClassifiers)[keyof typeof XAmzTargetListDocumentClassifiers]
  | (string & {});

export const xAmzTargetListDocumentClassifiersSchema: EnumSchema<XAmzTargetListDocumentClassifiers> =
  s.enumOf<XAmzTargetListDocumentClassifiers>(XAmzTargetListDocumentClassifiers);
