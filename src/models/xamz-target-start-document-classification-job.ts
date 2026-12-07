import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartDocumentClassificationJob = {
  Comprehend20171127StartDocumentClassificationJob: "Comprehend_20171127.StartDocumentClassificationJob",
} as const;
export type XAmzTargetStartDocumentClassificationJob =
  | (typeof XAmzTargetStartDocumentClassificationJob)[keyof typeof XAmzTargetStartDocumentClassificationJob]
  | (string & {});

export const xAmzTargetStartDocumentClassificationJobSchema: EnumSchema<XAmzTargetStartDocumentClassificationJob> =
  s.enumOf<XAmzTargetStartDocumentClassificationJob>(XAmzTargetStartDocumentClassificationJob);
