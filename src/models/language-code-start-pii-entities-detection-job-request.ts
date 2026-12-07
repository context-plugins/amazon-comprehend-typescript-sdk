import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The language of the input documents. Enter the language code for English (en) or Spanish (es).
 */
export const LanguageCodeStartPiiEntitiesDetectionJobRequest = {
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
export type LanguageCodeStartPiiEntitiesDetectionJobRequest =
  | (typeof LanguageCodeStartPiiEntitiesDetectionJobRequest)[keyof typeof LanguageCodeStartPiiEntitiesDetectionJobRequest]
  | (string & {});

export const languageCodeStartPiiEntitiesDetectionJobRequestSchema: EnumSchema<LanguageCodeStartPiiEntitiesDetectionJobRequest> =
  s.enumOf<LanguageCodeStartPiiEntitiesDetectionJobRequest>(LanguageCodeStartPiiEntitiesDetectionJobRequest);
