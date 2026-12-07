import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  languageCodeVariantOuongjSchema,
  type LanguageCodeVariantOuongj,
} from "./language-code-variant-ouongj.js";

export type DetectKeyPhrasesRequestAmazonComprehendOperationsApi = {
  /** A UTF-8 text string. The string must contain less than 100 KB of UTF-8 encoded characters. */
  text: string;
  /**
   * The language of the input documents. You can specify any of the primary languages supported by
   * Amazon Comprehend. All documents must be in the same language.
   */
  languageCode: LanguageCodeVariantOuongj;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectKeyPhrasesRequestAmazonComprehendOperationsApiSchema: Schema<DetectKeyPhrasesRequestAmazonComprehendOperationsApi> =
  s.object<DetectKeyPhrasesRequestAmazonComprehendOperationsApi>(
    {
      text: s.string(),
      languageCode: languageCodeVariantOuongjSchema,
      _keysMap: {
        text: "Text",
        languageCode: "LanguageCode",
      },
    },
    { additionalProperties: s.json() },
  );
