import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the status of the endpoint. Because the endpoint updates and creation are asynchronous,
 * so customers will need to wait for the endpoint to be Ready status before making inference
 * requests.
 */
export const StatusEndpointProperties = {
  Creating: "CREATING",
  Deleting: "DELETING",
  Failed: "FAILED",
  InService: "IN_SERVICE",
  Updating: "UPDATING",
} as const;
export type StatusEndpointProperties =
  | (typeof StatusEndpointProperties)[keyof typeof StatusEndpointProperties]
  | (string & {});

export const statusEndpointPropertiesSchema: EnumSchema<StatusEndpointProperties> =
  s.enumOf<StatusEndpointProperties>(StatusEndpointProperties);
