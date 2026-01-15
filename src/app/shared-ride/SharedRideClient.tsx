"use client";

import { Button } from "@headlessui/react";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import Form from "next/form";
import { useRouter } from "next/navigation";
import { Suspense, type Usable, use, useActionState, useCallback, useMemo, useState } from "react";

import ProgressBar from "@/components/ProgressBar";
import RideStepInfo from "@/components/rideOrder/RideStepInfo";
import RideStepOptions from "@/components/rideOrder/RideStepOptions";
import RideStepPayment from "@/components/rideOrder/RideStepPayment";
import RideStepSummary from "@/components/rideOrder/RideStepSummary";
import { getStepNumber, SHARED_RIDE_STEPS, STEP_TITLES, type RideStep } from "@/lib/definitions";
import { rideOrderAction } from "../../utils/rideOrder/action";
import SharedRideStepCourse from "./SharedRideStepCourse";

export type ApiProduct = {
  id_produit: string;
  libelle: string;
  adr_pec: string | null;
  adr_dep: string | null;
};

export type Product = {
  id_produit: string;
  depart: string;
  arrivee: string;
  libelle: string;
};

type SharedRideClientProps = {
  productPromise: Usable<any>;
  vehiclesPromise: Usable<any>;
};

export default function SharedRideClient({ productPromise, vehiclesPromise }: Readonly<SharedRideClientProps>) {
  // Fetch and process products
  const { data, error } = use(productPromise);
  const apiProducts: any[] = error ? [] : data;

  const { data: vehiclesData, error: vehiclesError } = use(vehiclesPromise);
  const apiVehicles = vehiclesError ? [] : vehiclesData;

  // Group products by departure location
  const groupedProducts = useMemo(() => {
    // @ts-expect-error
    const truc: Product[] = apiProducts
      // Sort by id_produit descending
      .sort((a: ApiProduct, b: ApiProduct) => b.id_produit.localeCompare(a.id_produit))
      // Keep only products with "<=>"" in the libelle
      .filter((product: ApiProduct) => product.libelle.includes("<=>"))
      // Remove duplicates based on libelle (keep first occurrence after sorting)
      // How it works:
      // - For each product at index 'idx', check all products BEFORE it (arr.slice(0, idx))
      // - If any previous product has the same libelle, it's a duplicate → reject it
      // - Otherwise, it's the first occurrence → keep it
      .filter((p, idx, arr) => !arr.slice(0, idx).some((x) => x.libelle === p.libelle))
      // Transform API products into internal Product format
      .map((p: ApiProduct): Product | null => {
        const match = p.libelle.match(/Transfert (.+) <=> (.+) \(TARIF PRO\)/);

        if (match) {
          return {
            id_produit: p.id_produit,
            depart: match[1],
            arrivee: match[2],
            libelle: p.libelle,
          };
        } else {
          return null;
        }
      })
      // Remove null values
      .filter(Boolean);

    // Group by departure location
    return Object.groupBy(truc, (p) => p.depart);
  }, [apiProducts]);

  // Get shared ride vehicle ID
  const sharedRideVehicle = apiVehicles.find((v: any) => v.libelle === "NAVETTE PARTAGÉE");
  const sharedRideVehicleId = sharedRideVehicle?.id_typeVh || null;

  // Form navigation states
  const [currentStep, setCurrentStep] = useState<RideStep>("course");
  const router = useRouter();

  //Form validation states
  const [stepCourseValid, setStepCourseValid] = useState<boolean>(false);
  const [stepInfoValid, setStepInfoValid] = useState<boolean>(false);

  // Form action state
  const [_message, formAction, _pending] = useActionState(rideOrderAction, null);

  // Form navigation functions
  const handleNextClick = useCallback(() => {
    if (currentStep === "course" && !stepCourseValid) {
      return;
    }

    if (currentStep === "course") setCurrentStep("options");
    else if (currentStep === "options") setCurrentStep("info");
    else if (currentStep === "info") setCurrentStep("summary");
    else if (currentStep === "summary") setCurrentStep("payment");
  }, [currentStep, stepCourseValid]);

  const handleBackClick = useCallback(() => {
    if (currentStep === "course") {
      router.back();
    } else if (currentStep === "options") {
      setCurrentStep("course");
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
          currentStep={getStepNumber(SHARED_RIDE_STEPS, currentStep)}
          totalSteps={SHARED_RIDE_STEPS.length}
        />

        {/* Step + title */}
        <div className="flex flex-col gap-8">
          {/* Step */}
          <div className="flex items-center gap-4 text-white">
            <button type="button" onClick={handleBackClick}>
              <ArrowLeftIcon className="w-12 text-[#DBAE06]" />
            </button>

            <p className="text-3xl font-semibold">Étape {getStepNumber(SHARED_RIDE_STEPS, currentStep)}</p>
          </div>
          <h2 className="text-4xl font-bold text-white">{STEP_TITLES[currentStep]}</h2>
        </div>
      </div>

      {/* Form */}
      <div className="fixed bottom-0 left-0 w-full h-2/3 bg-white rounded-t-4xl">
        <div className="h-full overflow-y-auto">
          <Form action={formAction} id="shared-ride-form" className="h-full">
            {/* Hidden input for vehicle type ID */}
            <input type="hidden" name="id_typeVh" value={sharedRideVehicleId || ""} />

            <Suspense>
              <SharedRideStepCourse
                currentStep={currentStep}
                onValidation={setStepCourseValid}
                groupedProducts={groupedProducts}
              />
            </Suspense>

            <RideStepOptions currentStep={currentStep} />

            <RideStepInfo currentStep={currentStep} onValidation={setStepInfoValid} />

            <RideStepSummary currentStep={currentStep} onModify={handleModify} rideType="shared" />

            <RideStepPayment currentStep={currentStep} formId="shared-ride-form" />

            {currentStep !== "payment" && (
              <div className="w-full text-center p-16 flex gap-4 justify-center">
                <Button
                  onClick={handleNextClick}
                  disabled={
                    (currentStep === "course" && !stepCourseValid) || (currentStep === "info" && !stepInfoValid)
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
