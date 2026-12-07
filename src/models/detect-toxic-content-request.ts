import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  languageCodeDetectToxicContentRequestSchema,
  type LanguageCodeDetectToxicContentRequest,
} from "./language-code-detect-toxic-content-request.js";
import { textSegmentSchema, type TextSegment } from "./text-segment.js";

export type DetectToxicContentRequest = {
  /**
   * A list of up to 10 text strings. Each string has a maximum size of 1 KB, and the maximum size
   * of the list is 10 KB.
   */
  textSegments: TextSegment[];
  /** The language of the input text. Currently, English is the only supported language. */
  languageCode: LanguageCodeDetectToxicContentRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectToxicContentRequestSchema: Schema<DetectToxicContentRequest> =
  s.object<DetectToxicContentRequest>(
    {
      textSegments: s.array(s.lazy(() => textSegmentSchema)),
      languageCode: languageCodeDetectToxicContentRequestSchema,
      _keysMap: {
        textSegments: "TextSegments",
        languageCode: "LanguageCode",
      },
    },
    { additionalProperties: s.json() },
  );
