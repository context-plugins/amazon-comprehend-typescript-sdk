import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The language code for the language of the documents that the classifier was trained on. */
export const LanguageCodeDocumentClassifierProperties = {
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
export type LanguageCodeDocumentClassifierProperties =
  | (typeof LanguageCodeDocumentClassifierProperties)[keyof typeof LanguageCodeDocumentClassifierProperties]
  | (string & {});

export const languageCodeDocumentClassifierPropertiesSchema: EnumSchema<LanguageCodeDocumentClassifierProperties> =
  s.enumOf<LanguageCodeDocumentClassifierProperties>(LanguageCodeDocumentClassifierProperties);
