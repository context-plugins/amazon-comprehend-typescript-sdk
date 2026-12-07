import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the mode in which the specific classifier was trained. This also indicates the format
 * of input documents and the format of the confusion matrix. Each classifier can only be trained in
 * one mode and this cannot be changed once the classifier is trained.
 */
export const ModeDocumentClassifierProperties = {
  MultiClass: "MULTI_CLASS",
  MultiLabel: "MULTI_LABEL",
} as const;
export type ModeDocumentClassifierProperties =
  | (typeof ModeDocumentClassifierProperties)[keyof typeof ModeDocumentClassifierProperties]
  | (string & {});

export const modeDocumentClassifierPropertiesSchema: EnumSchema<ModeDocumentClassifierProperties> =
  s.enumOf<ModeDocumentClassifierProperties>(ModeDocumentClassifierProperties);
