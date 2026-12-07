import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the job. SUBMITTED - The job has been received and is queued for processing.
 * IN_PROGRESS - Amazon Comprehend is processing the job. COMPLETED - The job was successfully
 * completed and the output is available. FAILED - The job did not complete. To get details, use the
 * DescribeTargetedSentimentDetectionJob operation.
 */
export const JobStatusStartTargetedSentimentDetectionJobResponse = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  StopRequested: "STOP_REQUESTED",
  Stopped: "STOPPED",
} as const;
export type JobStatusStartTargetedSentimentDetectionJobResponse =
  | (typeof JobStatusStartTargetedSentimentDetectionJobResponse)[keyof typeof JobStatusStartTargetedSentimentDetectionJobResponse]
  | (string & {});

export const jobStatusStartTargetedSentimentDetectionJobResponseSchema: EnumSchema<JobStatusStartTargetedSentimentDetectionJobResponse> =
  s.enumOf<JobStatusStartTargetedSentimentDetectionJobResponse>(
    JobStatusStartTargetedSentimentDetectionJobResponse,
  );
