import z from "zod";

export const ServerModel = z.object({
  base_server: z.string(),
  base_name: z.string(),
  base_user: z.string(),
  base_password: z.string(),
});

export type ServerModel = z.infer<typeof ServerModel>;
