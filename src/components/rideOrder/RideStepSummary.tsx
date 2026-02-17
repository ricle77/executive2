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
import { Suspense, use, useCallback, useEffect, useRef, useState } from "react";

import { useRideOrderDispatch, useRideOrderState } from "@/contexts/RideOrderContext";
import { vehicles } from "@/lib/vehicle-definition";
import { summaryAction } from "@/utils/rideOrder/summaryAction";
import { Failure, Success } from "@/utils/functions/result";

type RateResult = { success: false; message: string } | { success: true; amount: number };

interface RideStepSummaryProps {
  onModify: () => void;
  rideType?: "shared" | "classic";
  formId: string;
}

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

function RateLoadingSpinner() {
  return (
    <div className="flex flex-col items-center gap-4 py-8">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-zinc-200 border-t-[#DBAE06]" />
      <p className="text-2xl text-zinc-500">Calcul du tarif en cours...</p>
    </div>
  );
}

function RateDisplay({ ratePromise }: { ratePromise: ReturnType<typeof summaryAction> }) {
  const result = use(ratePromise);
  const dispatch = useRideOrderDispatch();
  const dispatched = useRef(false);

  useEffect(() => {
    if (dispatched.current) return;
    dispatched.current = true;

    if (result.success) {
      dispatch({ type: "RATE_RECEIVED", amount: result.data as number });
    } else {
      dispatch({ type: "RATE_FAILED", error: result.error.message });
    }
  }, [result, dispatch]);

  if (!result.success) {
    return (
      <p className="text-3xl font-semibold px-10 py-8 text-red-500 bg-red-50 rounded-2xl border border-red-500">
        Erreur : {result.error.message}
      </p>
    );
  }

  return (
    <div className="flex flex-col">
      <span className="text-4xl font-semibold text-zinc-900">
        {result.data.toFixed(2)}€ <sub className="text-sm">TTC</sub>
      </span>
      <span className="text-2xl font-medium text-zinc-500">Prix total</span>
    </div>
  );
}

export default function RideStepSummary({ onModify, rideType, formId }: Readonly<RideStepSummaryProps>) {
  const { currentStep, amount } = useRideOrderState();
  const dispatch = useRideOrderDispatch();
  const [ratePromise, setRatePromise] = useState<ReturnType<typeof summaryAction> | null>(null);

  // Trigger rate fetch when summary step becomes active
  useEffect(() => {
    if (currentStep !== "summary") {
      setRatePromise(null);
      return;
    }

    const form = document.getElementById(formId) as HTMLFormElement | null;

    if (!form) return;

    const formData = new FormData(form);

    setRatePromise(summaryAction(formData));
  }, [currentStep, formId]);

  const getRideInfo = useCallback(() => {
    if (currentStep !== "summary" || typeof window === "undefined") return null;

    const departInput = document.querySelector('input[name="depart"]') as HTMLInputElement;
    const destinationInput = document.querySelector('input[name="destination"]') as HTMLInputElement;
    const dateTimeInput = document.querySelector('input[name="date_time"]') as HTMLInputElement;
    const dateTimeReturnInput = document.querySelector('input[name="date_time_return"]') as HTMLInputElement;

    return {
      depart: departInput?.value || "",
      destination: destinationInput?.value || "",
      dateTime: dateTimeInput?.value || "",
      dateTimeReturn: dateTimeReturnInput?.value || "",
    };
  }, [currentStep]);

  const getSelectedVehicle = () => {
    if (currentStep !== "summary" || typeof window === "undefined") return null;

    if (rideType === "shared") {
      const navette = vehicles.get("NAVETTE PARTAGÉE");
      return navette
        ? {
            name: "Navette partagée",
            icon: navette.icon,
            capacity: navette.capacities.passenger,
          }
        : null;
    }

    const selectedVehicleInput = document.getElementById("selectedVehicle") as HTMLInputElement;

    const vehicleName = selectedVehicleInput?.value || "";
    const entry = [...vehicles.entries()].find(([name]) => name === vehicleName);
    if (!entry) return null;
    const [name, def] = entry;
    return { name, icon: def.icon, capacity: def.capacities.passenger };
  };

  const rideInfo = getRideInfo();
  const selectedVehicle = getSelectedVehicle();

  const passengersInput =
    typeof window !== "undefined" ? (document.getElementById("passengersId") as HTMLInputElement | null) : null;
  const luggagesInput =
    typeof window !== "undefined" ? (document.getElementById("luggagesId") as HTMLInputElement | null) : null;

  const handleNext = useCallback(() => {
    dispatch({ type: "SET_STEP", step: "info" });
  }, [dispatch]);

  return (
    <div className={currentStep === "summary" ? "flex flex-col" : "hidden"}>
      <div className="flex flex-col p-16 gap-8">
        {selectedVehicle ? (
          <div>
            <div className="flex items-center justify-between text-start px-10 py-8 rounded-2xl border border-zinc-300">
              <Image src={selectedVehicle.icon} width={160} height={160} alt={selectedVehicle.name} />
              <div className="flex flex-col gap-4">
                <span className="text-4xl font-semibold text-zinc-900">{selectedVehicle.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-medium text-zinc-500">Partagée</span>
                  <UsersIcon className="w-8 text-[#DBAE06]" />
                  <span className="text-2xl font-semibold text-zinc-900">{passengersInput?.value}</span>
                  <BriefcaseIcon className="w-8 text-[#DBAE06]" />
                  <span className="text-2xl font-semibold text-zinc-900">{luggagesInput?.value}</span>
                </div>
              </div>

              {/* Price from Logipax */}
              <Suspense fallback={<RateLoadingSpinner />}>
                {ratePromise && <RateDisplay ratePromise={ratePromise} />}
              </Suspense>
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
                  Départ : <span className="font-normal">{rideInfo.depart}</span>
                </p>
              </div>
              <div className="flex items-center gap-8">
                <FlagIcon className="w-12 text-[#DBAE06]" />
                <p className="font-semibold text-zinc-900">
                  Destination : <span className="font-normal">{rideInfo.destination}</span>
                </p>
              </div>
              <div className="flex items-center gap-8">
                <CalendarDaysIcon className="w-12 text-[#DBAE06]" />
                <p className="font-semibold text-zinc-900">
                  Date : <span className="font-normal">{formatDateTime(rideInfo.dateTime)}</span>
                </p>
              </div>
            </div>

            {rideInfo.dateTimeReturn ? (
              <div className="flex flex-col gap-4 text-3xl px-10 py-8 rounded-2xl border border-zinc-300">
                <div className="flex items-center gap-8">
                  <MapPinIcon className="w-12 text-[#DBAE06]" />
                  <p className="font-semibold text-zinc-900">
                    Départ : <span className="font-normal">{rideInfo.destination}</span>
                  </p>
                </div>
                <div className="flex items-center gap-8">
                  <FlagIcon className="w-12 text-[#DBAE06]" />
                  <p className="font-semibold text-zinc-900">
                    Destination : <span className="font-normal">{rideInfo.depart}</span>
                  </p>
                </div>
                <div className="flex items-center gap-8">
                  <CalendarDaysIcon className="w-12 text-[#DBAE06]" />
                  <p className="font-semibold text-zinc-900">
                    Date : <span className="font-normal">{formatDateTime(rideInfo.dateTimeReturn)}</span>
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-4 px-10 py-8 rounded-2xl border border-zinc-300">
                <ArrowsRightLeftIcon className="w-12 text-zinc-500" />
                <p className="text-3xl text-zinc-500">Pas de retour prévu pour cette course</p>
              </div>
            )}
          </>
        ) : (
          <p className="text-3xl font-semibold text-zinc-900">Aucune information de trajet disponible</p>
        )}
      </div>

      <div className="px-16 flex flex-col gap-4">
        <Button onClick={handleNext} className="btn-primary">
          Suivant
        </Button>
        <Button onClick={onModify} className="btn-secondary">
          Modifier
        </Button>
      </div>
    </div>
  );
}
