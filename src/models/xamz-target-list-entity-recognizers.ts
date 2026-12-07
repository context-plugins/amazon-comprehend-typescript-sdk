import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListEntityRecognizers = {
  Comprehend20171127ListEntityRecognizers: "Comprehend_20171127.ListEntityRecognizers",
} as const;
export type XAmzTargetListEntityRecognizers =
  | (typeof XAmzTargetListEntityRecognizers)[keyof typeof XAmzTargetListEntityRecognizers]
  | (string & {});

export const xAmzTargetListEntityRecognizersSchema: EnumSchema<XAmzTargetListEntityRecognizers> =
  s.enumOf<XAmzTargetListEntityRecognizers>(XAmzTargetListEntityRecognizers);
