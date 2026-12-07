import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The language of the input text. Enter the language code for English (en) or Spanish (es). */
export const LanguageCodeDetectPiiEntitiesRequest = {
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
export type LanguageCodeDetectPiiEntitiesRequest =
  | (typeof LanguageCodeDetectPiiEntitiesRequest)[keyof typeof LanguageCodeDetectPiiEntitiesRequest]
  | (string & {});

export const languageCodeDetectPiiEntitiesRequestSchema: EnumSchema<LanguageCodeDetectPiiEntitiesRequest> =
  s.enumOf<LanguageCodeDetectPiiEntitiesRequest>(LanguageCodeDetectPiiEntitiesRequest);
