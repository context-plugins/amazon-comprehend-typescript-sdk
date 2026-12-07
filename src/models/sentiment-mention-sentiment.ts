import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The sentiment of the mention. */
export const SentimentMentionSentiment = {
  Positive: "POSITIVE",
  Negative: "NEGATIVE",
  Neutral: "NEUTRAL",
  Mixed: "MIXED",
} as const;
export type SentimentMentionSentiment =
  | (typeof SentimentMentionSentiment)[keyof typeof SentimentMentionSentiment]
  | (string & {});

export const sentimentMentionSentimentSchema: EnumSchema<SentimentMentionSentiment> =
  s.enumOf<SentimentMentionSentiment>(SentimentMentionSentiment);
