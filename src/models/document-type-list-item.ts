import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeDocumentTypeListItemSchema,
  type TypeDocumentTypeListItem,
} from "./type-document-type-list-item.js";

export type DocumentTypeListItem = {
  /** Page number. */
  page?: number;
  /** Document type. */
  type?: TypeDocumentTypeListItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentTypeListItemSchema: Schema<DocumentTypeListItem> = s.object<DocumentTypeListItem>(
  {
    page: s.optional(s.int()),
    type: s.optional(s.lazy(() => typeDocumentTypeListItemSchema)),
    _keysMap: {
      page: "Page",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
