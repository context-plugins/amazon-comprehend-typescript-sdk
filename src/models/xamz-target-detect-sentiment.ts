import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDetectSentiment = {
  Comprehend20171127DetectSentiment: "Comprehend_20171127.DetectSentiment",
} as const;
export type XAmzTargetDetectSentiment =
  | (typeof XAmzTargetDetectSentiment)[keyof typeof XAmzTargetDetectSentiment]
  | (string & {});

export const xAmzTargetDetectSentimentSchema: EnumSchema<XAmzTargetDetectSentiment> =
  s.enumOf<XAmzTargetDetectSentiment>(XAmzTargetDetectSentiment);
