import CardPayment from "@/components/CardPayment";
import Modal from "@/components/Modal";
import SelectCard from "@/components/SelectCard";
import { Button } from "@headlessui/react";
import { CreditCardIcon, DevicePhoneMobileIcon } from "@heroicons/react/24/solid";

interface SharedRideStep5Props {
  currentStep: number;
  onConfirm?: () => void;
}

export default function SharedRideStep5({ currentStep, onConfirm }: SharedRideStep5Props) {
  return (
    <div className={currentStep === 5 ? "h-full" : "hidden"}>
      <div className="h-full flex flex-col items-center justify-center px-16 pt-16 gap-16">
        <Modal
          button={
            <SelectCard direction="row">
              <div className="mr-20 p-7 bg-yellow-300 rounded-full">
                <CreditCardIcon className="w-24 text-zinc-900" />
              </div>
              <div>
                <h2 className="text-4xl font-bold text-zinc-900">Carte bancaire</h2>
              </div>
            </SelectCard>
          }
          title="Carte bancaire"
          className="w-full max-w-3xl bg-white rounded-3xl"
        >
          <CardPayment onConfirm={onConfirm} />
        </Modal>

        <SelectCard direction="row">
          <div className="mr-20 p-7 bg-yellow-300 rounded-full">
            <DevicePhoneMobileIcon className="w-24 text-zinc-900" />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-zinc-900">Paiement mobile</h2>
          </div>
        </SelectCard>
      </div>
    </div>
  );
}
