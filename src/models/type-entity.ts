import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The entity type. For entity detection using the built-in model, this field contains one of the
 * standard entity types listed below. For custom entity detection, this field contains one of the
 * entity types that you specified when you trained your custom model.
 */
export const TypeEntity = {
  Person: "PERSON",
  Location: "LOCATION",
  Organization: "ORGANIZATION",
  CommercialItem: "COMMERCIAL_ITEM",
  Event: "EVENT",
  Date: "DATE",
  Quantity: "QUANTITY",
  Title: "TITLE",
  Other: "OTHER",
} as const;
export type TypeEntity = (typeof TypeEntity)[keyof typeof TypeEntity] | (string & {});

export const typeEntitySchema: EnumSchema<TypeEntity> = s.enumOf<TypeEntity>(TypeEntity);
