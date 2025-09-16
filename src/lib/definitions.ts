// ⏱️ Temporary, waiting for database usage

export const hotels = [
  { id: 1, name: "Hôtel Ibis" },
  { id: 2, name: "Formule 1" },
  { id: 3, name: "Mama Shelter" },
  { id: 4, name: "Sofitel" },
];

export const airports = [
  { id: 5, name: "Aéroport CDG" },
  { id: 6, name: "Aéroport Le Bourget" },
  { id: 7, name: "Aéroport Orly" },
];

export const stations = [
  { id: 8, name: "Gare de Chantilly" },
];

export const allPlaces = [
  ...hotels,
  ...airports,
  ...stations,
];

export const vehicles = [
  {
    name: "Berline",
    icon: "/icons/berline.svg",
    capacity: { passengers: 4, luggage: 2 },
    price: "51,38€",
  },
  {
    name: "Monospace",
    icon: "/icons/monospace.svg",
    capacity: { passengers: 6, luggage: 4 },
    price: "68,50€",
  },
  {
    name: "Minibus",
    icon: "/icons/minibus.svg",
    capacity: { passengers: 8, luggage: 6 },
    price: "85,20€",
  },
];
