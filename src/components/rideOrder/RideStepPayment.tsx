import { CreditCardIcon, DevicePhoneMobileIcon } from "@heroicons/react/24/solid";

import type { RideStep } from "@/lib/definitions";
import { Button } from "@headlessui/react";

interface RideStepPaymentProps {
  currentStep: RideStep;
  formId: string;
}

export default function RideStepPayment({ currentStep, formId }: Readonly<RideStepPaymentProps>) {
  return (
    <div className={currentStep === "payment" ? "h-full" : "hidden"}>
      <div className="h-full flex flex-col items-center justify-center px-16 pt-16 gap-16">
        {/* *************************************** TEMPORARY SUBMIT BUTTONS *************************************** */}
        <Button
          type="submit"
          form={formId}
          className="w-full flex items-center px-16 py-20 gap-20 bg-zinc-50 rounded-3xl border border-zinc-300 active:bg-zinc-100 active:border-zinc-500 cursor-pointer"
        >
          <div className="p-7 bg-linear-to-br from-[#FFD700] to-[#B8860B] rounded-full">
            <CreditCardIcon className="w-24 text-zinc-900" />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-zinc-900">Carte bancaire</h2>
          </div>
        </Button>

        <Button
          type="submit"
          form={formId}
          className="w-full flex items-center px-16 py-20 gap-20 bg-zinc-50 rounded-3xl border border-zinc-300 active:bg-zinc-100 active:border-zinc-500 cursor-pointer"
        >
          <div className="p-7 bg-linear-to-br from-[#FFD700] to-[#B8860B] rounded-full">
            <DevicePhoneMobileIcon className="w-24 text-zinc-900" />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-zinc-900">Paiement mobile</h2>
          </div>
        </Button>
      </div>
    </div>
  );
}
