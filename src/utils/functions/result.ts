import { z } from "zod/mini";

const schema = z.discriminatedUnion("success", [
  z.object({
    success: z.literal(true),
    data: z.any(),
    problem: z.null(),
  }),
  z.object({
    success: z.literal(false),
    data: z.null(),
    problem: z.any(),
  }),
]);

export type Result = z.infer<typeof schema>;

export function Result(data: any): Result {
  return schema.parse(data);
}
