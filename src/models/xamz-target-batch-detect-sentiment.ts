import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchDetectSentiment = {
  Comprehend20171127BatchDetectSentiment: "Comprehend_20171127.BatchDetectSentiment",
} as const;
export type XAmzTargetBatchDetectSentiment =
  | (typeof XAmzTargetBatchDetectSentiment)[keyof typeof XAmzTargetBatchDetectSentiment]
  | (string & {});

export const xAmzTargetBatchDetectSentimentSchema: EnumSchema<XAmzTargetBatchDetectSentiment> =
  s.enumOf<XAmzTargetBatchDetectSentiment>(XAmzTargetBatchDetectSentiment);
