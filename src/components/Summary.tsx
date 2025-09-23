import { Button } from "@headlessui/react";
import {
  ArrowsRightLeftIcon,
  BriefcaseIcon,
  CalendarDaysIcon,
  FlagIcon,
  MapPinIcon,
  UsersIcon,
} from "@heroicons/react/24/solid";
import Image from "next/image";
import { useCallback } from "react";
import { vehicles } from "@/lib/definitions";

interface SummaryProps {
  currentStep: number;
  onModify: () => void;
  rideType?: "shared" | "classic";
}

// Function to format date and time
const formatDateTime = (dateTimeString: string) => {
  if (!dateTimeString) return "";

  const date = new Date(dateTimeString);

  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function Summary({
  currentStep,
  onModify,
  rideType,
}: SummaryProps) {
  // Function to get ride information
  const getRideInfo = useCallback(() => {
    if (currentStep !== 5 || typeof window === "undefined") return null;

    const departInput = document.querySelector(
      'input[name="depart"]',
    ) as HTMLInputElement;
    const destinationInput = document.querySelector(
      'input[name="destination"]',
    ) as HTMLInputElement;
    const dateTimeInput = document.querySelector(
      'input[name="date_time"]',
    ) as HTMLInputElement;
    const dateTimeReturnInput = document.querySelector(
      'input[name="date_time_return"]',
    ) as HTMLInputElement;

    return {
      depart: departInput?.value || "",
      destination: destinationInput?.value || "",
      dateTime: dateTimeInput?.value || "",
      dateTimeReturn: dateTimeReturnInput?.value || "",
    };
  }, [currentStep]);

  // Function to get selected vehicle
  // ⚠️ Should have used useCallback here?
  const getSelectedVehicle = () => {
    if (currentStep !== 5 || typeof window === "undefined") return null;

    if (rideType === "shared") {
      return vehicles.find((vehicle) => vehicle.name === "Minibus");
    }

    const selectedVehicleInput = document.getElementById(
      "selected_vehicle",
    ) as HTMLInputElement;
    const vehicleName = selectedVehicleInput?.value || "";
    return vehicles.find((vehicle) => vehicle.name === vehicleName) || null;
  };

  const rideInfo = getRideInfo();
  const selectedVehicle = getSelectedVehicle();

  // Get passengers and luggages input
  // ⚠️ Should have used useMemo here?
  const passengersInput =
    typeof window !== "undefined"
      ? (document.getElementById("passengersId") as HTMLInputElement | null)
      : null;
  const luggagesInput =
    typeof window !== "undefined"
      ? (document.getElementById("luggagesId") as HTMLInputElement | null)
      : null;

  return (
    <div className={currentStep === 5 ? "flex flex-col" : "hidden"}>
      <div className="flex flex-col p-16 gap-8">
        {selectedVehicle ? (
          <div>
            <div className="flex items-center justify-between text-start px-10 py-8 rounded-2xl border border-zinc-300">
              {/* Vehicle icon */}
              <Image
                src={selectedVehicle.icon}
                width={160}
                height={160}
                alt={selectedVehicle.name}
              />

              {/* Vehicle info */}
              <div className="flex flex-col">
                <span className="text-4xl font-semibold text-zinc-900">
                  {selectedVehicle.name}
                </span>

                <div className="flex items-center gap-2">
                  <span className="text-2xl font-medium text-zinc-500">
                    Partagée
                  </span>
                  <UsersIcon className="w-8 text-[#DBAE06]" />

                  <span className="text-2xl font-semibold text-zinc-900">
                    {passengersInput?.value}
                  </span>

                  <BriefcaseIcon className="w-8 text-[#DBAE06]" />
                  <span className="text-2xl font-semibold text-zinc-900">
                    {luggagesInput?.value}
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="flex flex-col">
                <span className="text-4xl font-semibold text-zinc-900">
                  {selectedVehicle.price}
                </span>
                <span className="text-2xl font-medium text-zinc-500">
                  Prix total
                </span>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-3xl font-semibold px-10 py-8 text-red-500 bg-red-50 rounded-2xl border border-red-500">
            Aucun véhicule sélectionné
          </p>
        )}
        {rideInfo ? (
          <>
            <div className="flex flex-col gap-4 text-3xl px-10 py-8 rounded-2xl border border-zinc-300">
              <div className="flex items-center gap-8">
                <MapPinIcon className="w-12 text-[#DBAE06]" />
                <p className="font-semibold text-zinc-900">
                  Départ :{" "}
                  <span className="font-normal">{rideInfo.depart}</span>
                </p>
              </div>
              <div className="flex items-center gap-8">
                <FlagIcon className="w-12 text-[#DBAE06]" />
                <p className="font-semibold text-zinc-900">
                  Destination :{" "}
                  <span className="font-normal">{rideInfo.destination}</span>
                </p>
              </div>
              <div className="flex items-center gap-8">
                <CalendarDaysIcon className="w-12 text-[#DBAE06]" />
                <p className="font-semibold text-zinc-900">
                  Date :{" "}
                  <span className="font-normal">
                    {formatDateTime(rideInfo.dateTime)}
                  </span>
                </p>
              </div>
            </div>

            {rideInfo.dateTimeReturn ? (
              <div className="flex flex-col gap-4 text-3xl px-10 py-8 rounded-2xl border border-zinc-300">
                <div className="flex items-center gap-8">
                  <MapPinIcon className="w-12 text-[#DBAE06]" />
                  <p className="font-semibold text-zinc-900">
                    Départ :{" "}
                    <span className="font-normal">{rideInfo.destination}</span>
                  </p>
                </div>
                <div className="flex items-center gap-8">
                  <FlagIcon className="w-12 text-[#DBAE06]" />
                  <p className="font-semibold text-zinc-900">
                    Destination :{" "}
                    <span className="font-normal">{rideInfo.depart}</span>
                  </p>
                </div>
                <div className="flex items-center gap-8">
                  <CalendarDaysIcon className="w-12 text-[#DBAE06]" />
                  <p className="font-semibold text-zinc-900">
                    Date :{" "}
                    <span className="font-normal">
                      {formatDateTime(rideInfo.dateTimeReturn)}
                    </span>
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-4 px-10 py-8 rounded-2xl border border-zinc-300">
                <ArrowsRightLeftIcon className="w-12 text-zinc-500" />
                <p className="text-3xl text-zinc-500">
                  Pas de retour prévu pour cette course
                </p>
              </div>
            )}
          </>
        ) : (
          <p className="text-3xl font-semibold text-zinc-900">
            Aucune information de trajet disponible
          </p>
        )}
      </div>

      <div className="px-16">
        <Button onClick={onModify} className="btn-primary">
          Modifier
        </Button>
      </div>
    </div>
  );
}
