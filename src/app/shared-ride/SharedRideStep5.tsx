import CardPayment from "@/components/CardPayment";
import Modal from "@/components/Modal";
import SelectCard from "@/components/SelectCard";
import { CreditCardIcon, DevicePhoneMobileIcon } from "@heroicons/react/24/solid";
import { useState } from "react";

interface SharedRideStep5Props {
  currentStep: number;
  onConfirm?: () => void;
}

export default function SharedRideStep5({ currentStep, onConfirm }: SharedRideStep5Props) {
  const [cardName, setCardName] = useState<string>("");
  const [cardNumber, setCardNumber] = useState<string>("");
  const [cardExpiration, setCardExpiration] = useState<string>("");
  const [cardCvc, setCardCvc] = useState<string>("");

  return (
    <div className={currentStep === 5 ? "h-full" : "hidden"}>
      {/* Hidden inputs for card details */}
      <input type="hidden" name="card_name" value={cardName} />
      <input type="hidden" name="card_number" value={cardNumber} />
      <input type="hidden" name="card_expiration" value={cardExpiration} />
      <input type="hidden" name="card_cvc" value={cardCvc} />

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
          <CardPayment
            onConfirm={onConfirm}
            onCardInfoChange={(name, number, expiration, cvc) => {
              setCardName(name);
              setCardNumber(number);
              setCardExpiration(expiration);
              setCardCvc(cvc);
            }}
          />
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
