import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDetectTargetedSentiment = {
  Comprehend20171127DetectTargetedSentiment: "Comprehend_20171127.DetectTargetedSentiment",
} as const;
export type XAmzTargetDetectTargetedSentiment =
  | (typeof XAmzTargetDetectTargetedSentiment)[keyof typeof XAmzTargetDetectTargetedSentiment]
  | (string & {});

export const xAmzTargetDetectTargetedSentimentSchema: EnumSchema<XAmzTargetDetectTargetedSentiment> =
  s.enumOf<XAmzTargetDetectTargetedSentiment>(XAmzTargetDetectTargetedSentiment);
