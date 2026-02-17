"use client";

import { Button } from "@headlessui/react";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import Form from "next/form";
import { useRouter } from "next/navigation";
import { Suspense, useActionState, useCallback, useState } from "react";

import ProgressBar from "@/components/ProgressBar";
import RideStepInfo from "@/components/rideOrder/RideStepInfo";
import RideStepOptions from "@/components/rideOrder/RideStepOptions";
import RideStepPayment from "@/components/rideOrder/RideStepPayment";
import RideStepSummary from "@/components/rideOrder/RideStepSummary";
import { RideOrderProvider, useRideOrderDispatch, useRideOrderState } from "@/contexts/RideOrderContext";
import { getStepNumber, SHARED_RIDE_STEPS, STEP_TITLES } from "@/lib/definitions";
import SharedRideStepCourse from "./SharedRideStepCourse";

export default function SharedRideClient() {
  return (
    <RideOrderProvider initialStep="course">
      <SharedRideForm />
    </RideOrderProvider>
  );
}

function SharedRideForm() {
  const router = useRouter();
  const { currentStep } = useRideOrderState();
  const dispatch = useRideOrderDispatch();
  const [_, formAction, pending] = useActionState(() => {}, null);

  const [stepCourseValid, setStepCourseValid] = useState<boolean>(false);
  const [stepInfoValid, setStepInfoValid] = useState<boolean>(false);

  const handleNextClick = useCallback(() => {
    if (currentStep === "course" && !stepCourseValid) return;

    if (currentStep === "course") dispatch({ type: "SET_STEP", step: "options" });
    else if (currentStep === "options") dispatch({ type: "SET_STEP", step: "summary" });
    else if (currentStep === "summary") dispatch({ type: "SET_STEP", step: "info" });
    else if (currentStep === "info") dispatch({ type: "SET_STEP", step: "payment" });
  }, [currentStep, stepCourseValid, dispatch]);
  const handleBackClick = useCallback(() => {
    if (currentStep === "course") router.back();
    else if (currentStep === "options") dispatch({ type: "SET_STEP", step: "course" });
    else if (currentStep === "summary") dispatch({ type: "SET_STEP", step: "options" });
    else if (currentStep === "info") dispatch({ type: "SET_STEP", step: "summary" });
    else if (currentStep === "payment") dispatch({ type: "SET_STEP", step: "info" });
  }, [currentStep, router, dispatch]);
  const handleModify = useCallback(() => {
    dispatch({ type: "SET_STEP", step: "course" });
  }, [dispatch]);

  return (
    <div className="flex flex-col h-full bg-zinc-900">
      <div className="h-1/3 flex flex-col justify-center gap-16 px-16 pt-28">
        <ProgressBar
          currentStep={getStepNumber(SHARED_RIDE_STEPS, currentStep)}
          totalSteps={SHARED_RIDE_STEPS.length}
        />
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-4 text-white">
            <button type="button" onClick={handleBackClick}>
              <ArrowLeftIcon className="w-12 text-[#DBAE06]" />
            </button>
            <p className="text-3xl font-semibold">Étape {getStepNumber(SHARED_RIDE_STEPS, currentStep)}</p>
          </div>
          <h2 className="text-4xl font-bold text-white">{STEP_TITLES[currentStep]}</h2>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 w-full h-2/3 bg-white rounded-t-4xl">
        <div className="h-full overflow-y-auto">
          {/* FORM */}
          <Form action={formAction} id="shared-ride-form" className="h-full">
            <Suspense>
              <SharedRideStepCourse currentStep={currentStep} onValidation={setStepCourseValid} />
            </Suspense>
            <RideStepOptions currentStep={currentStep} />
            <RideStepInfo currentStep={currentStep} onValidation={setStepInfoValid} />
            <RideStepSummary onModify={handleModify} rideType="shared" formId="shared-ride-form" />
            <RideStepPayment formId="shared-ride-form" />

            {currentStep !== "payment" && currentStep !== "summary" && (
              <div className="w-full text-center p-16 flex gap-4 justify-center">
                <Button
                  onClick={handleNextClick}
                  disabled={
                    (currentStep === "course" && !stepCourseValid) || (currentStep === "info" && !stepInfoValid)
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
