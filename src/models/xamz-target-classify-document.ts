import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetClassifyDocument = {
  Comprehend20171127ClassifyDocument: "Comprehend_20171127.ClassifyDocument",
} as const;
export type XAmzTargetClassifyDocument =
  | (typeof XAmzTargetClassifyDocument)[keyof typeof XAmzTargetClassifyDocument]
  | (string & {});

export const xAmzTargetClassifyDocumentSchema: EnumSchema<XAmzTargetClassifyDocument> =
  s.enumOf<XAmzTargetClassifyDocument>(XAmzTargetClassifyDocument);
