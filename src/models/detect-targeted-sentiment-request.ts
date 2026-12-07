import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  languageCodeVariantCkxpawSchema,
  type LanguageCodeVariantCkxpaw,
} from "./language-code-variant-ckxpaw.js";

export type DetectTargetedSentimentRequest = {
  /** A UTF-8 text string. The maximum string length is 5 KB. */
  text: string;
  /** The language of the input documents. Currently, English is the only supported language. */
  languageCode: LanguageCodeVariantCkxpaw;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectTargetedSentimentRequestSchema: Schema<DetectTargetedSentimentRequest> =
  s.object<DetectTargetedSentimentRequest>(
    {
      text: s.string(),
      languageCode: languageCodeVariantCkxpawSchema,
      _keysMap: {
        text: "Text",
        languageCode: "LanguageCode",
      },
    },
    { additionalProperties: s.json() },
  );
