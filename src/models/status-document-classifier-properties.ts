import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the document classifier. If the status is TRAINED the classifier is ready to use.
 * If the status is TRAINED_WITH_WARNINGS the classifier training succeeded, but you should review
 * the warnings returned in the CreateDocumentClassifier response. If the status is FAILED you can
 * see additional information about why the classifier wasn't trained in the Message field.
 */
export const StatusDocumentClassifierProperties = {
  Submitted: "SUBMITTED",
  Training: "TRAINING",
  Deleting: "DELETING",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
  InError: "IN_ERROR",
  Trained: "TRAINED",
  TrainedWithWarning: "TRAINED_WITH_WARNING",
} as const;
export type StatusDocumentClassifierProperties =
  | (typeof StatusDocumentClassifierProperties)[keyof typeof StatusDocumentClassifierProperties]
  | (string & {});

export const statusDocumentClassifierPropertiesSchema: EnumSchema<StatusDocumentClassifierProperties> =
  s.enumOf<StatusDocumentClassifierProperties>(StatusDocumentClassifierProperties);
