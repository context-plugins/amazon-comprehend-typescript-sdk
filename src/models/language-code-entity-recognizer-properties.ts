import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The language of the input documents. All documents must be in the same language. Only English
 * ("en") is currently supported.
 */
export const LanguageCodeEntityRecognizerProperties = {
  En: "en",
  Es: "es",
  Fr: "fr",
  De: "de",
  It: "it",
  Pt: "pt",
  Ar: "ar",
  Hi: "hi",
  Ja: "ja",
  Ko: "ko",
  Zh: "zh",
  ZhTw: "zh-TW",
} as const;
export type LanguageCodeEntityRecognizerProperties =
  | (typeof LanguageCodeEntityRecognizerProperties)[keyof typeof LanguageCodeEntityRecognizerProperties]
  | (string & {});

export const languageCodeEntityRecognizerPropertiesSchema: EnumSchema<LanguageCodeEntityRecognizerProperties> =
  s.enumOf<LanguageCodeEntityRecognizerProperties>(LanguageCodeEntityRecognizerProperties);
