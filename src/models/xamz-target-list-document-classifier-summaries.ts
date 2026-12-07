import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDocumentClassifierSummaries = {
  Comprehend20171127ListDocumentClassifierSummaries: "Comprehend_20171127.ListDocumentClassifierSummaries",
} as const;
export type XAmzTargetListDocumentClassifierSummaries =
  | (typeof XAmzTargetListDocumentClassifierSummaries)[keyof typeof XAmzTargetListDocumentClassifierSummaries]
  | (string & {});

export const xAmzTargetListDocumentClassifierSummariesSchema: EnumSchema<XAmzTargetListDocumentClassifierSummaries> =
  s.enumOf<XAmzTargetListDocumentClassifierSummaries>(XAmzTargetListDocumentClassifierSummaries);
