import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  languageCodeDetectPiiEntitiesRequestSchema,
  type LanguageCodeDetectPiiEntitiesRequest,
} from "./language-code-detect-pii-entities-request.js";

export type DetectPiiEntitiesRequest = {
  /** A UTF-8 text string. The maximum string size is 100 KB. */
  text: string;
  /** The language of the input text. Enter the language code for English (en) or Spanish (es). */
  languageCode: LanguageCodeDetectPiiEntitiesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectPiiEntitiesRequestSchema: Schema<DetectPiiEntitiesRequest> =
  s.object<DetectPiiEntitiesRequest>(
    {
      text: s.string(),
      languageCode: languageCodeDetectPiiEntitiesRequestSchema,
      _keysMap: {
        text: "Text",
        languageCode: "LanguageCode",
      },
    },
    { additionalProperties: s.json() },
  );
