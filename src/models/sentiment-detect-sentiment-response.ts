import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The inferred sentiment that Amazon Comprehend has the highest level of confidence in. */
export const SentimentDetectSentimentResponse = {
  Positive: "POSITIVE",
  Negative: "NEGATIVE",
  Neutral: "NEUTRAL",
  Mixed: "MIXED",
} as const;
export type SentimentDetectSentimentResponse =
  | (typeof SentimentDetectSentimentResponse)[keyof typeof SentimentDetectSentimentResponse]
  | (string & {});

export const sentimentDetectSentimentResponseSchema: EnumSchema<SentimentDetectSentimentResponse> =
  s.enumOf<SentimentDetectSentimentResponse>(SentimentDetectSentimentResponse);
