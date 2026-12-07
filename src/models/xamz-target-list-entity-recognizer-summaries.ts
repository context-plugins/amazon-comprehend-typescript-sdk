import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListEntityRecognizerSummaries = {
  Comprehend20171127ListEntityRecognizerSummaries: "Comprehend_20171127.ListEntityRecognizerSummaries",
} as const;
export type XAmzTargetListEntityRecognizerSummaries =
  | (typeof XAmzTargetListEntityRecognizerSummaries)[keyof typeof XAmzTargetListEntityRecognizerSummaries]
  | (string & {});

export const xAmzTargetListEntityRecognizerSummariesSchema: EnumSchema<XAmzTargetListEntityRecognizerSummaries> =
  s.enumOf<XAmzTargetListEntityRecognizerSummaries>(XAmzTargetListEntityRecognizerSummaries);
