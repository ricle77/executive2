"use client";

import { Button } from "@headlessui/react";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import Form from "next/form";
import { useRouter } from "next/navigation";
import { type Usable, use, useActionState, useCallback, useState } from "react";

import ProgressBar from "@/components/ProgressBar";
import { getStepNumber, CLASSIC_RIDE_STEPS, STEP_TITLES, type RideStep, vehiclesConfig } from "@/lib/definitions";
import { rideOrderAction } from "../../utils/rideOrder/action";
import RideStepOptions from "@/components/rideOrder/RideStepOptions";
import RideStepInfo from "@/components/rideOrder/RideStepInfo";
import RideStepSummary from "@/components/rideOrder/RideStepSummary";
import RideStepPayment from "@/components/rideOrder/RideStepPayment";
import ClassicRideStepCourse from "./ClassicRideStepCourse";
import ClassicRideStepVehicle from "./ClassicRideStepVehicle";

type ClassicRideClientProps = {
  vehiclesPromise: Usable<any>;
};

export default function ClassicRideClient({ vehiclesPromise }: Readonly<ClassicRideClientProps>) {
  const result = use(vehiclesPromise);
  const apiVehicles = result.error ? [] : result.data;

  const vehicles = apiVehicles
    .filter(
      (vehicle: any) =>
        vehiclesConfig[vehicle.libelle as keyof typeof vehiclesConfig] && vehicle.libelle !== "NAVETTE PARTAGÉE"
    )
    .map((vehicle: any) => ({
      id_typeVh: vehicle.id_typeVh,
      name: vehicle.libelle,
      icon: vehiclesConfig[vehicle.libelle as keyof typeof vehiclesConfig].icon,
      capacity: vehiclesConfig[vehicle.libelle as keyof typeof vehiclesConfig].capacity,
    }));

  console.log("Véhicules finaux:", vehicles);

  // Form navigation states
  const [currentStep, setCurrentStep] = useState<RideStep>("course");
  const router = useRouter();

  //Form validation states
  const [stepCourseValid, setStepCourseValid] = useState<boolean>(false);
  const [stepVehicleValid, setStepVehicleValid] = useState<boolean>(false);
  const [stepInfoValid, setStepInfoValid] = useState<boolean>(false);

  // Form action state
  const [_message, formAction, _pending] = useActionState(rideOrderAction, null);

  // Form navigation functions
  const handleNextClick = useCallback(() => {
    if (currentStep === "course" && !stepCourseValid) {
      return;
    }

    if (currentStep === "course") setCurrentStep("vehicle");
    else if (currentStep === "vehicle") setCurrentStep("options");
    else if (currentStep === "options") setCurrentStep("info");
    else if (currentStep === "info") setCurrentStep("summary");
    else if (currentStep === "summary") setCurrentStep("payment");
  }, [currentStep, stepCourseValid]);

  const handleBackClick = useCallback(() => {
    if (currentStep === "course") {
      router.back();
    } else if (currentStep === "vehicle") {
      setCurrentStep("course");
    } else if (currentStep === "options") {
      setCurrentStep("vehicle");
    } else if (currentStep === "info") {
      setCurrentStep("options");
    } else if (currentStep === "summary") {
      setCurrentStep("info");
    } else if (currentStep === "payment") {
      setCurrentStep("summary");
    }
  }, [currentStep, router]);

  const handleModify = useCallback(() => {
    setCurrentStep("course");
  }, []);

  return (
    <div className="flex flex-col h-full bg-zinc-900">
      {/* Progress bar + titles */}
      <div className="h-1/3 flex flex-col justify-center gap-16 px-16 pt-28">
        <ProgressBar
          currentStep={getStepNumber(CLASSIC_RIDE_STEPS, currentStep)}
          totalSteps={CLASSIC_RIDE_STEPS.length}
        />

        {/* Step + title */}
        <div className="flex flex-col gap-8">
          {/* Step */}
          <div className="flex items-center gap-4 text-white">
            <button type="button" onClick={handleBackClick}>
              <ArrowLeftIcon className="w-12 text-[#DBAE06]" />
            </button>

            <p className="text-3xl font-semibold">Étape {getStepNumber(CLASSIC_RIDE_STEPS, currentStep)}</p>
          </div>
          <h2 className="text-4xl font-bold text-white">{STEP_TITLES[currentStep]}</h2>
        </div>
      </div>

      {/* Form */}
      <div className="fixed bottom-0 left-0 w-full h-2/3 bg-white rounded-t-4xl">
        <div className="h-full overflow-y-auto">
          <Form action={formAction} id="classic-ride-form" className="h-full">
            <ClassicRideStepCourse currentStep={currentStep} onValidation={setStepCourseValid} />

            <ClassicRideStepVehicle currentStep={currentStep} onValidation={setStepVehicleValid} vehicles={vehicles} />

            <RideStepOptions currentStep={currentStep} />

            <RideStepInfo currentStep={currentStep} onValidation={setStepInfoValid} />

            <RideStepSummary currentStep={currentStep} onModify={handleModify} rideType="classic" vehicles={vehicles} />

            <RideStepPayment currentStep={currentStep} formId="classic-ride-form" />

            {currentStep !== "payment" && (
              <div className="w-full text-center p-16 flex gap-4 justify-center">
                <Button
                  onClick={handleNextClick}
                  disabled={
                    (currentStep === "course" && !stepCourseValid) ||
                    (currentStep === "vehicle" && !stepVehicleValid) ||
                    (currentStep === "info" && !stepInfoValid)
                  }
                  className={currentStep === "summary" ? "btn-secondary" : "btn-primary"}
                >
                  {currentStep === "summary" ? "Confirmer et payer" : "Suivant"}
                </Button>
              </div>
            )}
          </Form>
        </div>
      </div>
    </div>
  );
}
