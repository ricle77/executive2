import { z } from "zod/mini";

export const Navette = z.object({
  id: z.number(),
  lieu: z.string(),
  departs: z.union([z.array(z.string()), z.string()]),
  retours: z.union([z.array(z.string()), z.string()]),
});

export type Navette = z.infer<typeof Navette>;

export const navettes_semaine = {
  "Chateau J&F": [
    {
      id: 1351,
      lieu: "Gare de Chantilly",
      departs: ["8:30", "10:30", "12:00", "13:00", "14:00", "15:00"],
      retours: ["9:00", "9:30", "11:00", "11:30"],
    },
    {
      id: 1352,
      lieu: "Roissy CDG TERMINAL 2F",
      departs: ["6:30", "16:00", "18:00"],
      retours: [],
    },
  ],
} as const;

export const navettes_weekend = {
  // 6 is for Saturday (according to Date API)
  6: {
    "Chateau J&F": [
      {
        id: 1399,
        lieu: "Gare de Chantilly",
        departs: ["12:15", "16:00"],
        retours: ["14:00", "17:00"],
      },
      {
        id: 1395,
        lieu: "Chateau de Chantilly",
        departs: ["9:45", "12:45"],
        retours: ["13:00", "16:30"],
      },
    ],
  },
  // 0 is for Sunday (according to Date API)
  0: {
    "Chateau J&F": [
      {
        id: 1395,
        lieu: "Gare de Chantilly",
        departs: ["12:15", "16:00"],
        retours: ["11:30", "17:00"],
      },
    ],
  },
} as const;
