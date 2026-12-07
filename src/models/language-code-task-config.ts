import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Language code for the language that the model supports. */
export const LanguageCodeTaskConfig = {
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
export type LanguageCodeTaskConfig =
  | (typeof LanguageCodeTaskConfig)[keyof typeof LanguageCodeTaskConfig]
  | (string & {});

export const languageCodeTaskConfigSchema: EnumSchema<LanguageCodeTaskConfig> =
  s.enumOf<LanguageCodeTaskConfig>(LanguageCodeTaskConfig);
