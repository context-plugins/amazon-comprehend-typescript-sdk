import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The language code of the input documents. You can specify any of the following languages
 * supported by Amazon Comprehend: German ("de"), English ("en"), Spanish ("es"), French ("fr"),
 * Italian ("it"), or Portuguese ("pt").
 */
export const LanguageCodeDetectSyntaxRequest = {
  En: "en",
  Es: "es",
  Fr: "fr",
  De: "de",
  It: "it",
  Pt: "pt",
} as const;
export type LanguageCodeDetectSyntaxRequest =
  | (typeof LanguageCodeDetectSyntaxRequest)[keyof typeof LanguageCodeDetectSyntaxRequest]
  | (string & {});

export const languageCodeDetectSyntaxRequestSchema: EnumSchema<LanguageCodeDetectSyntaxRequest> =
  s.enumOf<LanguageCodeDetectSyntaxRequest>(LanguageCodeDetectSyntaxRequest);
