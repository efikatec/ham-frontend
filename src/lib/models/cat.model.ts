import { z } from "zod";

const CatSetRigMsgSchema = z.object({
  set: z.literal("RIG-MSG"),
  rig_msg: z.string(),
});

const CatSetMeterSchema = z.object({
  set: z.literal("METER"),
  measurement: z.literal(["S", "COMP", "ALC", "PWD", "SWR", "IDD", "VDD"]),
  value: z.int32().min(0).max(255),
});

const CatGetTxSchema = z.object({
  get: z.literal("TX"),
});

const CatSetTxSchema = z.object({
  set: z.literal("TX"),
  on: z.boolean(),
});

const CatGetFreqSchema = z.object({
  get: z.literal("FREQ"),
  vfo: z.int32().positive(),
});

const CatSetFreqSchema = z.object({
  set: z.literal("FREQ"),
  vfo: z.int32().positive(),
  freq: z.int64().positive(),
});

const CatGetModeSchema = z.object({
  get: z.literal("MODE"),
  vfo: z.int32().positive(),
});

const _CatSetModeSchema = z.object({
  set: z.literal("MODE"),
  vfo: z.int32().positive(),
});

const CatSetModeSsb = _CatSetModeSchema.extend({
  mode: z.literal("SSB"),
  sideband: z.literal(["LSB", "USB"]),
});

const CatSetModeAm = _CatSetModeSchema.extend({
  mode: z.literal("AM"),
  bandWidth: z.literal(["NARROW", "WIDE"]).or(z.int32().positive()),
});

const CatSetModeFm = _CatSetModeSchema.extend({
  mode: z.literal("FM"),
  bandWidth: z.literal(["NARROW", "WIDE"]).or(z.int32().positive()),
});

export const GetSetMode = z.discriminatedUnion("mode", [
  CatSetModeSsb,
  CatSetModeAm,
  CatSetModeFm,
]);

export const CatGetchema = z.discriminatedUnion("get", [
  CatGetTxSchema,
  CatGetFreqSchema,
  CatGetModeSchema,
]);
export type ICatGet = z.input<typeof CatGetchema>;

export const CatSetSchema = z.discriminatedUnion("set", [
  CatSetRigMsgSchema,
  CatSetMeterSchema,
  CatSetTxSchema,
  CatSetFreqSchema,
  GetSetMode,
]);
export type ICatSet = z.input<typeof CatSetSchema>;
