import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of input documents for training the model. Provide plain-text documents to create a
 * plain-text model, and provide semi-structured documents to create a native document model.
 */
export const DocumentTypeDocumentClassifierInputDataConfig = {
  PlainTextDocument: "PLAIN_TEXT_DOCUMENT",
  SemiStructuredDocument: "SEMI_STRUCTURED_DOCUMENT",
} as const;
export type DocumentTypeDocumentClassifierInputDataConfig =
  | (typeof DocumentTypeDocumentClassifierInputDataConfig)[keyof typeof DocumentTypeDocumentClassifierInputDataConfig]
  | (string & {});

export const documentTypeDocumentClassifierInputDataConfigSchema: EnumSchema<DocumentTypeDocumentClassifierInputDataConfig> =
  s.enumOf<DocumentTypeDocumentClassifierInputDataConfig>(DocumentTypeDocumentClassifierInputDataConfig);
