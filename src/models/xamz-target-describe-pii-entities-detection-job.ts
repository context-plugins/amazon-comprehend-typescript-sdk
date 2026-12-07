import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribePiiEntitiesDetectionJob = {
  Comprehend20171127DescribePiiEntitiesDetectionJob: "Comprehend_20171127.DescribePiiEntitiesDetectionJob",
} as const;
export type XAmzTargetDescribePiiEntitiesDetectionJob =
  | (typeof XAmzTargetDescribePiiEntitiesDetectionJob)[keyof typeof XAmzTargetDescribePiiEntitiesDetectionJob]
  | (string & {});

export const xAmzTargetDescribePiiEntitiesDetectionJobSchema: EnumSchema<XAmzTargetDescribePiiEntitiesDetectionJob> =
  s.enumOf<XAmzTargetDescribePiiEntitiesDetectionJob>(XAmzTargetDescribePiiEntitiesDetectionJob);
