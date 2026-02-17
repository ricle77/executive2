export type Navette = {
  id_produit: number;
  lieu: string;
  departs: string[];
  retours: string[];
};

export const navettes_semaine = {
  "Château Jeanne & The Forest": [
    {
      id_produit: 1351,
      lieu: "Gare de Chantilly",
      departs: ["08:30", "10:30", "12:00", "13:00", "14:00", "15:00"],
      retours: ["09:00", "09:30", "11:00", "11:30"],
    },
    {
      id_produit: 1352,
      lieu: "Roissy CDG TERMINAL 2F",
      departs: ["06:30", "16:00", "18:00"],
      retours: [],
    },
  ],
  "Gare de Chantilly": [
    {
      id_produit: 1351,
      lieu: "Château Jeanne & The Forest",
      departs: ["09:00", "09:30", "11:00", "11:30"],
      retours: [],
    },
  ],
} as const;

export const navettes_weekend = {
  // 6 is for Saturday (according to Date API)
  6: {
    "Château Jeanne & The Forest": [
      {
        id_produit: 1399,
        lieu: "Gare de Chantilly",
        departs: ["12:15", "16:00"],
        retours: ["14:00", "17:00"],
      },
      {
        id_produit: 1395,
        lieu: "Chateau de Chantilly",
        departs: ["09:45", "12:45"],
        retours: ["13:00", "16:30"],
      },
    ],
  },
  // 0 is for Sunday (according to Date API)
  0: {
    "Château Jeanne & The Forest": [
      {
        id_produit: 1395,
        lieu: "Gare de Chantilly",
        departs: ["12:15", "16:00"],
        retours: ["11:30", "17:00"],
      },
    ],
  },
} as const;

export const navettes = new Map([
  // Lundi
  [
    1,
    {
      "Château Jeanne & The Forest": [
        {
          id_produit: 1351,
          lieu: "Gare de Chantilly",
          departs: ["08:30", "10:30", "12:00", "13:00", "14:00", "15:00"],
          retours: ["09:00", "09:30", "11:00", "11:30"],
        },
        {
          id_produit: 1352,
          lieu: "Roissy CDG TERMINAL 2F",
          departs: ["06:30", "16:00", "18:00"],
          retours: [],
        },
      ],
      "Gare de Chantilly": [
        {
          id_produit: 1351,
          lieu: "Château Jeanne & The Forest",
          departs: ["09:00", "09:30", "11:00", "11:30"],
          retours: ["10:30", "12:00", "13:00", "14:00", "15:00"],
        },
      ],
    },
  ],
  // Mardi
  [
    2,
    {
      "Château Jeanne & The Forest": [
        {
          id_produit: 1351,
          lieu: "Gare de Chantilly",
          departs: ["08:30", "10:30", "12:00", "13:00", "14:00", "15:00"],
          retours: ["09:00", "09:30", "11:00", "11:30"],
        },
        {
          id_produit: 1352,
          lieu: "Roissy CDG TERMINAL 2F",
          departs: ["06:30", "16:00", "18:00"],
          retours: [],
        },
      ],
      "Gare de Chantilly": [
        {
          id_produit: 1351,
          lieu: "Château Jeanne & The Forest",
          departs: ["09:00", "09:30", "11:00", "11:30"],
          retours: ["10:30", "12:00", "13:00", "14:00", "15:00"],
        },
      ],
    },
  ],
  // Mercredi
  [
    3,
    {
      "Château Jeanne & The Forest": [
        {
          id_produit: 1351,
          lieu: "Gare de Chantilly",
          departs: ["08:30", "10:30", "12:00", "13:00", "14:00", "15:00"],
          retours: ["09:00", "09:30", "11:00", "11:30"],
        },
        {
          id_produit: 1352,
          lieu: "Roissy CDG TERMINAL 2F",
          departs: ["06:30", "16:00", "18:00"],
          retours: [],
        },
      ],
      "Gare de Chantilly": [
        {
          id_produit: 1351,
          lieu: "Château Jeanne & The Forest",
          departs: ["09:00", "09:30", "11:00", "11:30"],
          retours: ["10:30", "12:00", "13:00", "14:00", "15:00"],
        },
      ],
    },
  ],
  // Jeudi
  [
    4,
    {
      "Château Jeanne & The Forest": [
        {
          id_produit: 1351,
          lieu: "Gare de Chantilly",
          departs: ["08:30", "10:30", "12:00", "13:00", "14:00", "15:00"],
          retours: ["09:00", "09:30", "11:00", "11:30"],
        },
        {
          id_produit: 1352,
          lieu: "Roissy CDG TERMINAL 2F",
          departs: ["06:30", "16:00", "18:00"],
          retours: [],
        },
      ],
      "Gare de Chantilly": [
        {
          id_produit: 1351,
          lieu: "Château Jeanne & The Forest",
          departs: ["09:00", "09:30", "11:00", "11:30"],
          retours: ["10:30", "12:00", "13:00", "14:00", "15:00"],
        },
      ],
    },
  ],
  // Vendredi
  [
    5,
    {
      "Château Jeanne & The Forest": [
        {
          id_produit: 1351,
          lieu: "Gare de Chantilly",
          departs: ["08:30", "10:30", "12:00", "13:00", "14:00", "15:00"],
          retours: ["09:00", "09:30", "11:00", "11:30"],
        },
        {
          id_produit: 1352,
          lieu: "Roissy CDG TERMINAL 2F",
          departs: ["06:30", "16:00", "18:00"],
          retours: [],
        },
      ],
      "Gare de Chantilly": [
        {
          id_produit: 1351,
          lieu: "Château Jeanne & The Forest",
          departs: ["09:00", "09:30", "11:00", "11:30"],
          retours: ["10:30", "12:00", "13:00", "14:00", "15:00"],
        },
      ],
    },
  ],
  // Samedi
  [
    6,
    {
      "Château Jeanne & The Forest": [
        {
          id_produit: 1399,
          lieu: "Gare de Chantilly",
          departs: ["12:15", "16:00"],
          retours: ["14:00", "17:00"],
        },
        {
          id_produit: 1395,
          lieu: "Château de Chantilly",
          departs: ["09:45", "12:45"],
          retours: ["13:00", "16:30"],
        },
      ],
      "Gare de Chantilly": [
        {
          id_produit: 1399,
          lieu: "Château Jeanne & The Forest",
          departs: ["14:00", "17:00"],
          retours: ["16:00"],
        },
      ],
    },
  ],
  // Dimanche
  [
    0,
    {
      "Château Jeanne & The Forest": [
        {
          id_produit: 1395,
          lieu: "Gare de Chantilly",
          departs: ["12:15", "16:00"],
          retours: ["11:30", "17:00"],
        },
      ],
      "Gare de Chantilly": [
        {
          id_produit: 1395,
          lieu: "Château Jeanne & The Forest",
          departs: ["11:30", "17:00"],
          retours: ["12:15", "16:00"],
        },
      ],
    },
  ],
]);
