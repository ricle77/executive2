"use client";

import { useState } from "react";
import Form from "next/form";
import { useRouter } from "next/navigation";
import ProgressBar from "@/components/ProgressBar";

const stepTitles = [
  "On vous emmène où aujourd'hui ?",
  "Choisissez votre véhicule",
  "Informations passagers",
  "Récapitulatif de votre trajet",
  "Confirmation",
];

export default function SharedRidePage() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const router = useRouter();

  const handleBackClick = () => {
    if (currentStep === 1) {
      router.push("/");
    } else {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="flex flex-col h-full bg-zinc-900">
      {/* Progress bar + titles */}
      <div className="h-1/3 flex flex-col justify-center gap-16 px-16 pt-28">
        <ProgressBar currentStep={currentStep} />

        {/* Step + title */}
        <div className="flex flex-col gap-8">
          {/* Step */}
          <div className="flex items-center gap-4 text-white">
            <button onClick={handleBackClick}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-12 text-yellow-300"
              >
                <path
                  fillRule="evenodd"
                  d="M11.03 3.97a.75.75 0 0 1 0 1.06l-6.22 6.22H21a.75.75 0 0 1 0 1.5H4.81l6.22 6.22a.75.75 0 1 1-1.06 1.06l-7.5-7.5a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 0 1 1.06 0Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            <p className="text-3xl font-semibold">Étape {currentStep}</p>
          </div>
          <h2 className="text-4xl font-bold text-white">{stepTitles[currentStep - 1]}</h2>
        </div>
      </div>

      {/* Content */}
      <div className="fixed bottom-0 left-0 w-full h-2/3 p-16 bg-white rounded-t-4xl">
        <Form action={""}></Form>
      </div>
    </div>
  );
}
