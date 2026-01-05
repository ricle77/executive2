"use client";

import { Button } from "@headlessui/react";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import Form from "next/form";
import { useRouter } from "next/navigation";
import { type Usable, use, useActionState, useCallback, useState } from "react";

import ProgressBar from "@/components/ProgressBar";
import RideStep3 from "@/components/rideOrder/RideStep3";
import RideStep4 from "@/components/rideOrder/RideStep4";
import RideStep6 from "@/components/rideOrder/RideStep6";
import Summary from "@/components/Summary";
import { vehiclesConfig } from "@/lib/definitions";
import { rideOrderAction } from "../../utils/rideOrder/action";
import ClassicRideStep1 from "./ClassicRideStep1";
import ClassicRideStep2 from "./ClassicRideStep2";

type ClassicRideClientProps = {
  vehiclesPromise: Usable<any>;
};

const stepTitles = [
  "On vous emmène où aujourd'hui ?",
  "Quel véhicule vous convient le mieux ?",
  "Des options supplémentaires ?",
  "Entrez vos informations",
  "Vérifiez votre commande",
  "Choisissez votre méthode de paiement",
];

export default function ClassicRidePage({ vehiclesPromise }: ClassicRideClientProps) {
  const result = use(vehiclesPromise);
  const apiVehicles = result.error ? [] : result.data;

  const vehicles = apiVehicles
    .filter((vehicle: any) => vehiclesConfig[vehicle.libelle as keyof typeof vehiclesConfig])
    .map((vehicle: any) => ({
      id_typeVh: vehicle.id_typeVh,
      name: vehicle.libelle,
      icon: vehiclesConfig[vehicle.libelle as keyof typeof vehiclesConfig].icon,
      capacity: vehiclesConfig[vehicle.libelle as keyof typeof vehiclesConfig].capacity,
    }));

  console.log("Véhicules finaux:", vehicles);

  // Form navigation states
  const [currentStep, setCurrentStep] = useState<number>(1);
  const router = useRouter();

  //Form validation states
  const [step1Valid, setStep1Valid] = useState<boolean>(false);
  const [step2Valid, setStep2Valid] = useState<boolean>(false);
  const [step4Valid, setStep4Valid] = useState<boolean>(false);

  // Form action state
  const [_message, formAction, _pending] = useActionState(rideOrderAction, null);

  // Form navigation functions
  const handleNextClick = useCallback(() => {
    if (currentStep === 1 && !step1Valid) {
      return;
    }
    setCurrentStep((prevStep) => prevStep + 1);
  }, [currentStep, step1Valid]);

  const handleBackClick = useCallback(() => {
    if (currentStep === 1) {
      router.back();
    } else {
      setCurrentStep((prevStep) => prevStep - 1);
    }
  }, [currentStep, router]);

  // Summary functions
  const _handleSummary = useCallback(() => {
    setCurrentStep(6);
  }, []);

  const handleModify = useCallback(() => {
    setCurrentStep(1);
  }, []);

  return (
    <div className="flex flex-col h-full bg-zinc-900">
      {/* Progress bar + titles */}
      <div className="h-1/3 flex flex-col justify-center gap-16 px-16 pt-28">
        <ProgressBar currentStep={currentStep} />

        {/* Step + title */}
        <div className="flex flex-col gap-8">
          {/* Step */}
          <div className="flex items-center gap-4 text-white">
            <button type="button" onClick={handleBackClick}>
              <ArrowLeftIcon className="w-12 text-[#DBAE06]" />
            </button>

            <p className="text-3xl font-semibold">Étape {currentStep}</p>
          </div>
          <h2 className="text-4xl font-bold text-white">{stepTitles[currentStep - 1]}</h2>
        </div>
      </div>

      {/* Form */}
      <div className="fixed bottom-0 left-0 w-full h-2/3 bg-white rounded-t-4xl">
        <div className="h-full overflow-y-auto">
          <Form action={formAction} id="classic-ride-form" className="h-full">
            <ClassicRideStep1 currentStep={currentStep} onValidation={setStep1Valid} />

            <ClassicRideStep2 currentStep={currentStep} onValidation={setStep2Valid} vehicles={vehicles} />

            <RideStep3 currentStep={currentStep} />

            <RideStep4 currentStep={currentStep} onValidation={setStep4Valid} />

            <Summary currentStep={currentStep} onModify={handleModify} rideType="classic" vehicles={vehicles} />

            <RideStep6 currentStep={currentStep} formId="classic-ride-form" />

            {currentStep < 6 && (
              <div className="w-full text-center p-16 flex gap-4 justify-center">
                <Button
                  onClick={handleNextClick}
                  disabled={
                    (currentStep === 1 && !step1Valid) ||
                    (currentStep === 2 && !step2Valid) ||
                    (currentStep === 4 && !step4Valid)
                  }
                  className={currentStep === 5 ? "btn-secondary" : "btn-primary"}
                >
                  {currentStep === 5 ? "Confirmer et payer" : "Suivant"}
                </Button>
              </div>
            )}
          </Form>
        </div>
      </div>
    </div>
  );
}
