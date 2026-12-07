import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the status of the endpoint being returned. Possible values are: Creating, Ready,
 * Updating, Deleting, Failed.
 */
export const StatusEndpointFilter = {
  Creating: "CREATING",
  Deleting: "DELETING",
  Failed: "FAILED",
  InService: "IN_SERVICE",
  Updating: "UPDATING",
} as const;
export type StatusEndpointFilter =
  | (typeof StatusEndpointFilter)[keyof typeof StatusEndpointFilter]
  | (string & {});

export const statusEndpointFilterSchema: EnumSchema<StatusEndpointFilter> =
  s.enumOf<StatusEndpointFilter>(StatusEndpointFilter);
