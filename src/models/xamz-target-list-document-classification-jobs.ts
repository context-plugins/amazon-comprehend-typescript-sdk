import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDocumentClassificationJobs = {
  Comprehend20171127ListDocumentClassificationJobs: "Comprehend_20171127.ListDocumentClassificationJobs",
} as const;
export type XAmzTargetListDocumentClassificationJobs =
  | (typeof XAmzTargetListDocumentClassificationJobs)[keyof typeof XAmzTargetListDocumentClassificationJobs]
  | (string & {});

export const xAmzTargetListDocumentClassificationJobsSchema: EnumSchema<XAmzTargetListDocumentClassificationJobs> =
  s.enumOf<XAmzTargetListDocumentClassificationJobs>(XAmzTargetListDocumentClassificationJobs);
