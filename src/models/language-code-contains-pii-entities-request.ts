import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The language of the input documents. */
export const LanguageCodeContainsPiiEntitiesRequest = {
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
export type LanguageCodeContainsPiiEntitiesRequest =
  | (typeof LanguageCodeContainsPiiEntitiesRequest)[keyof typeof LanguageCodeContainsPiiEntitiesRequest]
  | (string & {});

export const languageCodeContainsPiiEntitiesRequestSchema: EnumSchema<LanguageCodeContainsPiiEntitiesRequest> =
  s.enumOf<LanguageCodeContainsPiiEntitiesRequest>(LanguageCodeContainsPiiEntitiesRequest);
