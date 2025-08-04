import { z } from "zod";

export const rideSchema = z.object({
  depart: z.string().trim(),
  destination: z.string().trim(),
  date_time: z.coerce.date(),
  date_time_return: z.coerce.date().nullable(),
  passengers: z.coerce.number().min(1, "1 passager minimum est requis"),
  luggages: z.coerce.number(),
});
