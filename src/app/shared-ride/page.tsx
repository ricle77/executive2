"use client";

import { useActionState, useCallback, useState } from "react";
import Form from "next/form";
import { useRouter } from "next/navigation";
import ProgressBar from "@/components/ProgressBar";
import { Button } from "@headlessui/react";
import { rideOrderAction } from "./action";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import SharedRideStep1 from "./SharedRideStep1";
import SharedRideStep2 from "./SharedRideStep2";
import SharedRideStep3 from "./SharedRideStep3";
import SharedRideStep4 from "./SharedRideStep4";
import SharedRideStep5 from "./SharedRideStep5";
import Summary from "./Summary";

const stepTitles = [
  "On vous emmène où aujourd'hui ?",
  "Quel véhicule vous convient le mieux ?",
  "Des options supplémentaires ?",
  "Entrez vos informations",
  "Choisissez votre méthode de paiement",
];

export default function SharedRidePage() {
  // Form navigation states
  const [currentStep, setCurrentStep] = useState<number>(1);
  const router = useRouter();

  //Form validation states
  const [step1Valid, setStep1Valid] = useState<boolean>(false);
  const [step2Valid, setStep2Valid] = useState<boolean>(false);
  const [step4Valid, setStep4Valid] = useState<boolean>(false);

  // Form action state
  const [message, formAction, pending] = useActionState(rideOrderAction, null);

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
  const handleSummary = useCallback(() => {
    setCurrentStep(6);
  }, []);

  const handleModify = useCallback(() => {
    setCurrentStep(1);
  }, []);

  return (
    <div className="flex flex-col h-full bg-zinc-900">
      {/* Progress bar + titles */}
      <div className="h-1/3 flex flex-col justify-center gap-16 px-16 pt-28">
        {currentStep < 6 && (
          <>
            <ProgressBar currentStep={currentStep} />

            {/* Step + title */}
            <div className="flex flex-col gap-8">
              {/* Step */}
              <div className="flex items-center gap-4 text-white">
                <button onClick={handleBackClick}>
                  <ArrowLeftIcon className="w-12 text-yellow-300" />
                </button>

                <p className="text-3xl font-semibold">Étape {currentStep}</p>
              </div>
              <h2 className="text-4xl font-bold text-white">{stepTitles[currentStep - 1]}</h2>
            </div>
          </>
        )}

        {/* Specific title for summary (step 6) */}
        {currentStep === 6 && (
          <div className="flex flex-col gap-16 text-white">
            <span className="text-5xl font-bold">Récapitulatif de votre course</span>
            <span className="text-3xl font-semibold">Vérifiez vos informations avant de confirmer</span>
          </div>
        )}
      </div>

      {/* Form */}
      <div className="fixed bottom-0 left-0 w-full h-2/3 bg-white rounded-t-4xl">
        <div className="h-full overflow-y-auto">
          <Form action={formAction} id="shared-ride-form" className="h-full">
            <SharedRideStep1 currentStep={currentStep} onValidation={setStep1Valid} />

            <SharedRideStep2 currentStep={currentStep} onValidation={setStep2Valid} />

            <SharedRideStep3 currentStep={currentStep} />

            <SharedRideStep4 currentStep={currentStep} onValidation={setStep4Valid} />

            <SharedRideStep5 currentStep={currentStep} onConfirm={handleSummary} />

            <Summary currentStep={currentStep} onModify={handleModify} />

            {currentStep < 5 && (
              <div className="w-full text-center p-16 flex gap-4 justify-center">
                <Button
                  onClick={handleNextClick}
                  disabled={
                    (currentStep === 1 && !step1Valid) ||
                    (currentStep === 2 && !step2Valid) ||
                    (currentStep === 4 && !step4Valid)
                  }
                  className="btn-primary"
                >
                  Suivant
                </Button>
              </div>
            )}
          </Form>
        </div>
      </div>
    </div>
  );
}
