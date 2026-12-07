import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The language of the input documents. You can specify any of the following languages supported by
 * Amazon Comprehend: German ("de"), English ("en"), Spanish ("es"), French ("fr"), Italian ("it"),
 * or Portuguese ("pt"). All documents must be in the same language.
 */
export const LanguageCodeBatchDetectSyntaxRequest = {
  En: "en",
  Es: "es",
  Fr: "fr",
  De: "de",
  It: "it",
  Pt: "pt",
} as const;
export type LanguageCodeBatchDetectSyntaxRequest =
  | (typeof LanguageCodeBatchDetectSyntaxRequest)[keyof typeof LanguageCodeBatchDetectSyntaxRequest]
  | (string & {});

export const languageCodeBatchDetectSyntaxRequestSchema: EnumSchema<LanguageCodeBatchDetectSyntaxRequest> =
  s.enumOf<LanguageCodeBatchDetectSyntaxRequest>(LanguageCodeBatchDetectSyntaxRequest);
