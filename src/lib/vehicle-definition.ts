type VehiculeType = "BERLINE" | "VAN" | "MINIVAN" | "NAVETTE PARTAGÉE";

type VehicleDefinition = {
  id_typeVh: number;
  capacities: { passenger: number; luggage: number };
  icon: string;
};

export const vehicles = new Map<VehiculeType, VehicleDefinition>([
  ["BERLINE", { id_typeVh: 1041, capacities: { passenger: 3, luggage: 3 }, icon: "/icons/berline.svg" }],
  ["VAN", { id_typeVh: 1042, capacities: { passenger: 5, luggage: 5 }, icon: "/icons/monospace.svg" }],
  ["MINIVAN", { id_typeVh: 1040, capacities: { passenger: 7, luggage: 7 }, icon: "/icons/minibus.svg" }],
  ["NAVETTE PARTAGÉE", { id_typeVh: 1071, capacities: { passenger: 0, luggage: 0 }, icon: "/icons/minibus.svg" }],
]);
