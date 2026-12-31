import { z } from "zod";

const DeviceBaseSchema = z.object({
  limit: z.int32().default(65536),
});

const SerialDeviceSchema = DeviceBaseSchema.extend({
  protocol: z.literal("SERIAL"),
  url: z.string(),
  baudrate: z.literal([4800, 9600, 19200, 38400]).default(9600),
  bytesize: z.literal([7, 8]).default(8),
  parity: z.literal(["N", "E", "O", "M", "S"]).default("N"),
  stopbits: z.literal([1, 2]).default(2),
  xonxoff: z.boolean().default(false),
  rtscts: z.boolean().default(false),
  dsrdtr: z.boolean().default(false),
  timeout: z.float32().nullable().default(null),
  write_timeout: z.float32().nullable().default(null),
});

const Ip4DeviceSchema = DeviceBaseSchema.extend({
  protocol: z.literal("IP4"),
  url: z.cidrv4(),
});

const Ip6DeviceSchema = DeviceBaseSchema.extend({
  protocol: z.literal("IP6"),
  url: z.cidrv6(),
});

export const DeviceSchema = z.discriminatedUnion("protocol", [
  SerialDeviceSchema,
  Ip4DeviceSchema,
  Ip6DeviceSchema,
]);
export type IDevice = z.input<typeof DeviceSchema>;
