import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The language of the input documents. You can specify any of the primary languages supported by
 * Amazon Comprehend. All documents must be in the same language.
 */
export const LanguageCodeVariantOuongj = {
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
export type LanguageCodeVariantOuongj =
  | (typeof LanguageCodeVariantOuongj)[keyof typeof LanguageCodeVariantOuongj]
  | (string & {});

export const languageCodeVariantOuongjSchema: EnumSchema<LanguageCodeVariantOuongj> =
  s.enumOf<LanguageCodeVariantOuongj>(LanguageCodeVariantOuongj);
