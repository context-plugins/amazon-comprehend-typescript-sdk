import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeKeyPhrasesDetectionJob = {
  Comprehend20171127DescribeKeyPhrasesDetectionJob: "Comprehend_20171127.DescribeKeyPhrasesDetectionJob",
} as const;
export type XAmzTargetDescribeKeyPhrasesDetectionJob =
  | (typeof XAmzTargetDescribeKeyPhrasesDetectionJob)[keyof typeof XAmzTargetDescribeKeyPhrasesDetectionJob]
  | (string & {});

export const xAmzTargetDescribeKeyPhrasesDetectionJobSchema: EnumSchema<XAmzTargetDescribeKeyPhrasesDetectionJob> =
  s.enumOf<XAmzTargetDescribeKeyPhrasesDetectionJob>(XAmzTargetDescribeKeyPhrasesDetectionJob);
