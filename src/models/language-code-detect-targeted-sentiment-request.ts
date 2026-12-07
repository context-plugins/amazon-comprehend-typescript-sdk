import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The language of the input documents. Currently, English is the only supported language. */
export const LanguageCodeDetectTargetedSentimentRequest = {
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
export type LanguageCodeDetectTargetedSentimentRequest =
  | (typeof LanguageCodeDetectTargetedSentimentRequest)[keyof typeof LanguageCodeDetectTargetedSentimentRequest]
  | (string & {});

export const languageCodeDetectTargetedSentimentRequestSchema: EnumSchema<LanguageCodeDetectTargetedSentimentRequest> =
  s.enumOf<LanguageCodeDetectTargetedSentimentRequest>(LanguageCodeDetectTargetedSentimentRequest);
