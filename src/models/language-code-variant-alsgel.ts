import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The language code of the input documents. */
export const LanguageCodeVariantAlsgel = {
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
export type LanguageCodeVariantAlsgel =
  | (typeof LanguageCodeVariantAlsgel)[keyof typeof LanguageCodeVariantAlsgel]
  | (string & {});

export const languageCodeVariantAlsgelSchema: EnumSchema<LanguageCodeVariantAlsgel> =
  s.enumOf<LanguageCodeVariantAlsgel>(LanguageCodeVariantAlsgel);
