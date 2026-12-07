import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Only supported relationship is a child relationship. */
export const TypeRelationshipsListItem = {
  Child: "CHILD",
} as const;
export type TypeRelationshipsListItem =
  | (typeof TypeRelationshipsListItem)[keyof typeof TypeRelationshipsListItem]
  | (string & {});

export const typeRelationshipsListItemSchema: EnumSchema<TypeRelationshipsListItem> =
  s.enumOf<TypeRelationshipsListItem>(TypeRelationshipsListItem);
