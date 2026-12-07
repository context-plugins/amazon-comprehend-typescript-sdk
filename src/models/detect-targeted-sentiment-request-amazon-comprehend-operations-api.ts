import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  languageCodeDetectTargetedSentimentRequestSchema,
  type LanguageCodeDetectTargetedSentimentRequest,
} from "./language-code-detect-targeted-sentiment-request.js";

export type DetectTargetedSentimentRequestAmazonComprehendOperationsApi = {
  /** A UTF-8 text string. The maximum string length is 5 KB. */
  text: string;
  /** The language of the input documents. Currently, English is the only supported language. */
  languageCode: LanguageCodeDetectTargetedSentimentRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectTargetedSentimentRequestAmazonComprehendOperationsApiSchema: Schema<DetectTargetedSentimentRequestAmazonComprehendOperationsApi> =
  s.object<DetectTargetedSentimentRequestAmazonComprehendOperationsApi>(
    {
      text: s.string(),
      languageCode: languageCodeDetectTargetedSentimentRequestSchema,
      _keysMap: {
        text: "Text",
        languageCode: "LanguageCode",
      },
    },
    { additionalProperties: s.json() },
  );
