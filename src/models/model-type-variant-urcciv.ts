import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Model type of the flywheel's model. */
export const ModelTypeVariantUrcciv = {
  DocumentClassifier: "DOCUMENT_CLASSIFIER",
  EntityRecognizer: "ENTITY_RECOGNIZER",
} as const;
export type ModelTypeVariantUrcciv =
  | (typeof ModelTypeVariantUrcciv)[keyof typeof ModelTypeVariantUrcciv]
  | (string & {});

export const modelTypeVariantUrccivSchema: EnumSchema<ModelTypeVariantUrcciv> =
  s.enumOf<ModelTypeVariantUrcciv>(ModelTypeVariantUrcciv);
