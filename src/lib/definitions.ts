/* ****************************************************************************************************************** */
/*                                               ⏱️ TEMPORARY MOCK DATA                                               */
/* ****************************************************************************************************************** */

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

// Available time slots for shared rides (for testing purposes)
export const SHARED_RIDE_TIME_SLOTS = ["08:00", "09:30", "11:00", "12:30", "14:00", "15:30", "17:00", "18:30", "20:00"];

/* ****************************************************************************************************************** */
/*                                             VEHICLE TYPES DEFINITIONS                                              */
/* ****************************************************************************************************************** */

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
  "NAVETTE PARTAGÉE": {
    icon: "/icons/minibus.svg",
    capacity: { passengers: 8, luggage: 6 },
  },
};

/* ****************************************************************************************************************** */
/*                                               RIDE STEPS DEFINITIONS                                               */
/* ****************************************************************************************************************** */

// Ride steps type
export type RideStep =
  | "course" // Ride informations
  | "vehicle" // Vehicle selection (classic ride only)
  | "options" // Special seats & instructions
  | "info" // Client informations
  | "summary" // Order summary
  | "payment"; // Payment details

// Step titles
export const STEP_TITLES: Record<RideStep, string> = {
  course: "On vous emmène où aujourd'hui ?",
  vehicle: "Quel véhicule vous convient le mieux ?",
  options: "Des options supplémentaires ?",
  info: "Entrez vos informations",
  summary: "Vérifiez votre commande",
  payment: "Choisissez votre méthode de paiement",
};

// Steps sequences
export const SHARED_RIDE_STEPS: RideStep[] = ["course", "options", "info", "summary", "payment"];
export const CLASSIC_RIDE_STEPS: RideStep[] = ["course", "vehicle", "options", "info", "summary", "payment"];

// Function to get the step number (1-based) from the step name
export function getStepNumber(steps: RideStep[], currentStep: RideStep): number {
  return steps.indexOf(currentStep) + 1;
}
