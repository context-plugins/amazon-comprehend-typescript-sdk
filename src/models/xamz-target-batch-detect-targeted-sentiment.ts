import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchDetectTargetedSentiment = {
  Comprehend20171127BatchDetectTargetedSentiment: "Comprehend_20171127.BatchDetectTargetedSentiment",
} as const;
export type XAmzTargetBatchDetectTargetedSentiment =
  | (typeof XAmzTargetBatchDetectTargetedSentiment)[keyof typeof XAmzTargetBatchDetectTargetedSentiment]
  | (string & {});

export const xAmzTargetBatchDetectTargetedSentimentSchema: EnumSchema<XAmzTargetBatchDetectTargetedSentiment> =
  s.enumOf<XAmzTargetBatchDetectTargetedSentiment>(XAmzTargetBatchDetectTargetedSentiment);
