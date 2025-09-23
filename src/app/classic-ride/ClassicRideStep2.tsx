import { Field, Radio, RadioGroup } from "@headlessui/react";
import {
  BriefcaseIcon,
  CheckCircleIcon,
  UsersIcon,
} from "@heroicons/react/24/solid";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { vehicles } from "@/lib/definitions";

interface ClassicRideStep2Props {
  currentStep: number;
  onValidation?: (isValid: boolean) => void;
}

export default function ClassicRideStep2({
  currentStep,
  onValidation,
}: ClassicRideStep2Props) {
  const [selectedVehicle, setSelectedVehicle] = useState<string>("");

  // ⚠️ Is there a better solution than currentStep in dependancy? Might need a rework here:
  // This issue was that in some steps during the form, the input was null and had no value,
  // resulting in wrong passengerCount

  // Get passengers and luggage count from previous step
  // biome-ignore lint/correctness/useExhaustiveDependencies: DOM element access requires currentStep dependency
  const passengersCount = useMemo(() => {
    if (typeof window === "undefined") return 1;
    const passengersInput = document.getElementById(
      "passengersId",
    ) as HTMLInputElement;
    return passengersInput ? parseInt(passengersInput.value, 10) : 1;
  }, [currentStep]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: DOM element access requires currentStep dependency
  const luggagesCount = useMemo(() => {
    if (typeof window === "undefined") return 0;
    const luggagesInput = document.getElementById(
      "luggagesId",
    ) as HTMLInputElement;
    return luggagesInput ? parseInt(luggagesInput.value, 10) : 0;
  }, [currentStep]);

  // Check if vehicle is suitable for passenger/luggage requirements
  const isVehicleSuitable = useCallback(
    (vehicle: any) => {
      return (
        vehicle.capacity.passengers >= passengersCount &&
        vehicle.capacity.luggage >= luggagesCount
      );
    },
    [passengersCount, luggagesCount],
  );

  // Validation of the step
  const validateStep = useCallback(() => {
    const isValid = selectedVehicle !== "";
    if (onValidation) onValidation(isValid);
  }, [selectedVehicle, onValidation]);

  useEffect(() => {
    validateStep();
  }, [validateStep]);

  return (
    <div className={currentStep === 2 ? "" : "hidden"}>
      {/* Hidden input for selected vehicle */}
      <input
        type="hidden"
        name="selected_vehicle"
        id="selected_vehicle"
        value={selectedVehicle}
      />

      <div className="flex flex-col px-16 pt-16 gap-12">
        <Field className="form-field">
          <RadioGroup
            value={selectedVehicle}
            onChange={setSelectedVehicle}
            className="flex flex-col gap-6"
          >
            {vehicles.map((vehicle) => {
              const isSuitable = isVehicleSuitable(vehicle);

              return (
                <div key={vehicle.name}>
                  <Radio
                    value={vehicle.name}
                    disabled={!isSuitable}
                    className={`group relative flex items-center px-10 py-8 gap-12 border border-zinc-300 rounded-2xl cursor-pointer data-checked:bg-yellow-50 data-checked:border-[#DBAE06] data-checked:border-2 hover:bg-zinc-50 ${
                      !isSuitable ? "opacity-30 cursor-not-allowed" : ""
                    }`}
                  >
                    {/* Vehicle icon */}
                    <Image
                      src={vehicle.icon}
                      height={160}
                      width={160}
                      className="object-contain"
                      alt={vehicle.name}
                    />

                    {/* Vehicle info */}
                    <div className="flex-1 flex flex-col gap-4">
                      <div className="flex items-center gap-6">
                        <h3 className="text-4xl font-semibold text-zinc-900">
                          {vehicle.name}
                        </h3>
                        {/* Check icon */}
                        <CheckCircleIcon className="w-10 text-[#DBAE06] opacity-0 group-data-checked:opacity-100" />
                      </div>

                      <div className="flex items-center gap-6">
                        <span className="text-2xl text-zinc-500 font-medium">
                          Capacité :
                        </span>
                        <div className="flex items-center gap-2">
                          <UsersIcon className="w-8 text-[#DBAE06]" />
                          <span className="text-3xl text-zinc-900 font-semibold">
                            {vehicle.capacity.passengers}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <BriefcaseIcon className="w-8 text-[#DBAE06]" />
                          <span className="text-3xl text-zinc-900 font-semibold">
                            {vehicle.capacity.luggage}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex flex-col gap-3 text-right">
                      <span className="text-4xl font-bold text-zinc-900">
                        {vehicle.price}
                      </span>
                      <p className="text-2xl text-zinc-500">Prix total</p>
                    </div>
                  </Radio>

                  {/* Message d'erreur en dehors de la bordure */}
                  {!isSuitable && (
                    <p className="text-xl text-red-500 font-medium mt-2 ml-4">
                      Capacité insuffisante pour votre demande
                    </p>
                  )}
                </div>
              );
            })}
          </RadioGroup>
        </Field>
      </div>
    </div>
  );
}
