import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sentimentMentionSentimentSchema,
  type SentimentMentionSentiment,
} from "./sentiment-mention-sentiment.js";
import { sentimentScoreSchema, type SentimentScore } from "./sentiment-score.js";

export type MentionSentiment = {
  /** The sentiment of the mention. */
  sentiment?: SentimentMentionSentiment;
  sentimentScore?: SentimentScore;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mentionSentimentSchema: Schema<MentionSentiment> = s.object<MentionSentiment>(
  {
    sentiment: s.optional(s.lazy(() => sentimentMentionSentimentSchema)),
    sentimentScore: s.optional(s.lazy(() => sentimentScoreSchema)),
    _keysMap: {
      sentiment: "Sentiment",
      sentimentScore: "SentimentScore",
    },
  },
  { additionalProperties: s.json() },
);
