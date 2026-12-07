import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetImportModel = {
  Comprehend20171127ImportModel: "Comprehend_20171127.ImportModel",
} as const;
export type XAmzTargetImportModel =
  | (typeof XAmzTargetImportModel)[keyof typeof XAmzTargetImportModel]
  | (string & {});

export const xAmzTargetImportModelSchema: EnumSchema<XAmzTargetImportModel> =
  s.enumOf<XAmzTargetImportModel>(XAmzTargetImportModel);
