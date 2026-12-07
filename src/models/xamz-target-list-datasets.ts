import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDatasets = {
  Comprehend20171127ListDatasets: "Comprehend_20171127.ListDatasets",
} as const;
export type XAmzTargetListDatasets =
  | (typeof XAmzTargetListDatasets)[keyof typeof XAmzTargetListDatasets]
  | (string & {});

export const xAmzTargetListDatasetsSchema: EnumSchema<XAmzTargetListDatasets> =
  s.enumOf<XAmzTargetListDatasets>(XAmzTargetListDatasets);
