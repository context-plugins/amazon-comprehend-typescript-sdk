import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Document type. */
export const TypeDocumentTypeListItem = {
  NativePdf: "NATIVE_PDF",
  ScannedPdf: "SCANNED_PDF",
  MsWord: "MS_WORD",
  Image: "IMAGE",
  PlainText: "PLAIN_TEXT",
  TextractDetectDocumentTextJson: "TEXTRACT_DETECT_DOCUMENT_TEXT_JSON",
  TextractAnalyzeDocumentJson: "TEXTRACT_ANALYZE_DOCUMENT_JSON",
} as const;
export type TypeDocumentTypeListItem =
  | (typeof TypeDocumentTypeListItem)[keyof typeof TypeDocumentTypeListItem]
  | (string & {});

export const typeDocumentTypeListItemSchema: EnumSchema<TypeDocumentTypeListItem> =
  s.enumOf<TypeDocumentTypeListItem>(TypeDocumentTypeListItem);
