import { z } from "zod";
import { DeviceSchema } from "./device.model";

const filenameSchema = z
  .string()
  .min(1, "Filename cannot be empty")
  .max(255, "Filename is too long");

const RigCatSchema = z.object({
  device: DeviceSchema,
  mapping: filenameSchema.nullable().default(null),
});

const RigAudioSchema = z.object({
  device: DeviceSchema,
});

export const RigSchema = z.object({
  cat: RigCatSchema.nullable(),
  audio: RigAudioSchema.nullable(),
});

export type IRig = z.input<typeof RigSchema>;
export const RigDictionarySchema = z.record(z.string(), RigSchema);
export type IRigDictionary = z.input<typeof RigDictionarySchema>;
