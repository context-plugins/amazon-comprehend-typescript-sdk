import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sentimentDetectSentimentResponseSchema,
  type SentimentDetectSentimentResponse,
} from "./sentiment-detect-sentiment-response.js";
import { sentimentScoreSchema, type SentimentScore } from "./sentiment-score.js";

export type DetectSentimentResponse = {
  /** The inferred sentiment that Amazon Comprehend has the highest level of confidence in. */
  sentiment?: SentimentDetectSentimentResponse;
  sentimentScore?: SentimentScore;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectSentimentResponseSchema: Schema<DetectSentimentResponse> =
  s.object<DetectSentimentResponse>(
    {
      sentiment: s.optional(s.lazy(() => sentimentDetectSentimentResponseSchema)),
      sentimentScore: s.optional(s.lazy(() => sentimentScoreSchema)),
      _keysMap: {
        sentiment: "Sentiment",
        sentimentScore: "SentimentScore",
      },
    },
    { additionalProperties: s.json() },
  );
