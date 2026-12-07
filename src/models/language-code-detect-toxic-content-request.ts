import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The language of the input text. Currently, English is the only supported language. */
export const LanguageCodeDetectToxicContentRequest = {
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
export type LanguageCodeDetectToxicContentRequest =
  | (typeof LanguageCodeDetectToxicContentRequest)[keyof typeof LanguageCodeDetectToxicContentRequest]
  | (string & {});

export const languageCodeDetectToxicContentRequestSchema: EnumSchema<LanguageCodeDetectToxicContentRequest> =
  s.enumOf<LanguageCodeDetectToxicContentRequest>(LanguageCodeDetectToxicContentRequest);
