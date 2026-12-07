import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the toxic content type. */
export const NameToxicContent = {
  Graphic: "GRAPHIC",
  HarassmentOrAbuse: "HARASSMENT_OR_ABUSE",
  HateSpeech: "HATE_SPEECH",
  Insult: "INSULT",
  Profanity: "PROFANITY",
  Sexual: "SEXUAL",
  ViolenceOrThreat: "VIOLENCE_OR_THREAT",
} as const;
export type NameToxicContent = (typeof NameToxicContent)[keyof typeof NameToxicContent] | (string & {});

export const nameToxicContentSchema: EnumSchema<NameToxicContent> =
  s.enumOf<NameToxicContent>(NameToxicContent);
