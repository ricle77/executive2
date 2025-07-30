import { z } from "zod";

export const loginSchema = z.object({
  username: z.string({ message: "invalid credentials" }).trim(),
  password: z.string({ message: "invalid credentials" }),
});
