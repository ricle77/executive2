import { useState } from "react";
import Modal from "@/components/Modal";
import SeatSelection from "./SeatSelection";
import { BriefcaseIcon, UsersIcon, CheckCircleIcon } from "@heroicons/react/24/solid";

interface SharedRideStep2Props {
  currentStep: number;
}

// ⏱️ Temporary, waiting for database usage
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

export default function SharedRideStep2({ currentStep }: SharedRideStep2Props) {
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);

  return (
    <div className={currentStep === 2 ? "" : "hidden"}>
      <input type="hidden" name="selected_vehicle" id="selected_vehicle" value={selectedVehicle || ""} />
      <input type="hidden" name="selected_seats" id="selected_seats" value="" />
      <div className="flex flex-col px-16 pt-16 gap-12">
        {vehicles.map((vehicle) => (
          <Modal
            key={vehicle.name}
            button={
              <div
                className={`flex items-center justify-between text-start px-10 py-8 rounded-2xl active:bg-zinc-50 active:border-zinc-400 ${
                  selectedVehicle === vehicle.name
                    ? "bg-yellow-50 border-2 border-yellow-300"
                    : "border border-zinc-300"
                }`}
              >
                {/* Vehicle icon */}
                <img src={vehicle.icon} className="w-40" alt={vehicle.name} />

                {/* Vehicle info */}
                <div className="flex flex-col">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl font-semibold text-zinc-900">{vehicle.name}</span>
                    {selectedVehicle === vehicle.name && <CheckCircleIcon className="w-10 text-yellow-300" />}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-medium text-zinc-500">Capacité : </span>
                    <UsersIcon className="w-8 text-yellow-300" />

                    <span className="text-2xl font-semibold text-zinc-900">{vehicle.capacity.passengers}</span>

                    <BriefcaseIcon className="w-8 text-yellow-300" />
                    <span className="text-2xl font-semibold text-zinc-900">{vehicle.capacity.luggage}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="flex flex-col">
                  <span className="text-4xl font-semibold text-zinc-900">{vehicle.price}</span>
                  <span className="text-2xl font-medium text-zinc-500">Prix total</span>
                </div>
              </div>
            }
            title={"Sélection des sièges"}
            className="w-full max-w-3xl bg-white rounded-3xl"
          >
            <SeatSelection vehicle={vehicle} onVehicleSelect={setSelectedVehicle} />
          </Modal>
        ))}
      </div>
    </div>
  );
}
