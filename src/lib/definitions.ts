// ⏱️ Temporary, waiting for database usage

export const hotels = [
  { id: 1, name: "Hôtel Ibis" },
  { id: 2, name: "Formule 1" },
  { id: 3, name: "Mama Shelter" },
  { id: 4, name: "Sofitel" },
];

export const airports = [{ id: 5, name: "Aéroport CDG - Terminal 2F" }];

export const stations = [{ id: 6, name: "Gare de Chantilly" }];

export const hotelsStations = [...hotels, ...stations];

export const allPlaces = [...hotels, ...airports, ...stations];

// Objects for vehicle definitions matching Logipax API
export const vehiclesConfig = {
  BERLINE: {
    icon: "/icons/berline.svg",
    capacity: { passengers: 4, luggage: 2 },
  },
  MINIVAN: {
    icon: "/icons/monospace.svg",
    capacity: { passengers: 6, luggage: 4 },
  },
  VAN: {
    icon: "/icons/minibus.svg",
    capacity: { passengers: 8, luggage: 6 },
  },
};
