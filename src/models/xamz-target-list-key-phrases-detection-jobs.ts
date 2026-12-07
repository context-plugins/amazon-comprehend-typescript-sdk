import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListKeyPhrasesDetectionJobs = {
  Comprehend20171127ListKeyPhrasesDetectionJobs: "Comprehend_20171127.ListKeyPhrasesDetectionJobs",
} as const;
export type XAmzTargetListKeyPhrasesDetectionJobs =
  | (typeof XAmzTargetListKeyPhrasesDetectionJobs)[keyof typeof XAmzTargetListKeyPhrasesDetectionJobs]
  | (string & {});

export const xAmzTargetListKeyPhrasesDetectionJobsSchema: EnumSchema<XAmzTargetListKeyPhrasesDetectionJobs> =
  s.enumOf<XAmzTargetListKeyPhrasesDetectionJobs>(XAmzTargetListKeyPhrasesDetectionJobs);
