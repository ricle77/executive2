import { vehicles } from "@/lib/definitions";
import { CloseButton, Field, Input, Label } from "@headlessui/react";
import { BriefcaseIcon, UsersIcon } from "@heroicons/react/24/solid";
import { useCallback, useEffect, useMemo, useState } from "react";

interface CardPaymentProps {
  pending?: boolean;
  onConfirm?: () => void;
  onCardInfoChange?: (name: string, number: string, expiration: string, cvc: string) => void;
}

// Function to format card numbers
const formatCardNumber = (value: string) => {
  const cleaned = value.replace(/\D/g, "");
  const limited = cleaned.substring(0, 16);
  const formatted = limited.replace(/(\d{4})(?=\d)/g, "$1 ");

  return formatted;
};

// Function to format expiration dates
const formatExpirationDate = (value: string) => {
  const cleaned = value.replace(/\D/g, "");
  const limited = cleaned.substring(0, 6);

  if (limited.length >= 2) {
    return limited.substring(0, 2) + "/" + limited.substring(2);
  }

  return limited;
};

export default function CardPayment({ onConfirm, onCardInfoChange }: CardPaymentProps) {
  // States to manage card information
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiration, setCardExpiration] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  // State to manage form validity
  const [isValid, setIsValid] = useState(false);

  // Selected vehicle
  const selectedVehicle = useMemo(() => {
    if (typeof window === "undefined") return null;

    const vehicleName = (document.getElementById("selected_vehicle") as HTMLInputElement)?.value;

    return vehicles.find((vehicle) => vehicle.name === vehicleName);
  }, []);

  // Passengers & luggages input
  const passengersInput = useMemo(() => {
    if (typeof window === "undefined") return null;

    return (document.getElementById("passengersId") as HTMLInputElement)!;
  }, []);

  const luggagesInput = useMemo(() => {
    if (typeof window === "undefined") return null;

    return (document.getElementById("luggagesId") as HTMLInputElement)!;
  }, []);

  // Validate form fields
  const validateForm = useCallback(() => {
    const isNameValid = cardName.trim().length >= 4;
    const isCardNumberValid = /^\d{15,16}$/.test(cardNumber.replace(/\s/g, ""));
    const isCvcValid = /^\d{3,4}$/.test(cardCvc);
    const isExpirationValid = /^\d{2}\/\d{4}$/.test(cardExpiration);

    setIsValid(isNameValid && isCardNumberValid && isCvcValid && isExpirationValid);
  }, [cardName, cardNumber, cardExpiration, cardCvc]);

  useEffect(() => {
    validateForm();
  }, [validateForm]);

  // Handle confirm button click
  const handleConfirm = useCallback(() => {
    if (onCardInfoChange) {
      onCardInfoChange(cardName, cardNumber.replace(/\s/g, ""), cardExpiration, cardCvc);
    }
    onConfirm?.();
  }, [cardName, cardNumber, cardExpiration, cardCvc, onConfirm, onCardInfoChange]);

  return (
    <div className="flex flex-col p-4 gap-12">
      {selectedVehicle ? (
        <div>
          <div className="flex items-center justify-between text-start px-10 py-8 rounded-2xl border border-zinc-300 active:bg-zinc-50 active:border-zinc-400">
            {/* Vehicle icon */}
            <img src={selectedVehicle.icon} className="w-40" alt={selectedVehicle.name} />

            {/* Vehicle info */}
            <div className="flex flex-col">
              <span className="text-4xl font-semibold text-zinc-900">{selectedVehicle.name}</span>

              <div className="flex items-center gap-2">
                <span className="text-2xl font-medium text-zinc-500">Partagée</span>
                <UsersIcon className="w-8 text-yellow-300" />

                <span className="text-2xl font-semibold text-zinc-900">{passengersInput?.value}</span>

                <BriefcaseIcon className="w-8 text-yellow-300" />
                <span className="text-2xl font-semibold text-zinc-900">{luggagesInput?.value}</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex flex-col">
              <span className="text-4xl font-semibold text-zinc-900">{selectedVehicle.price}</span>
              <span className="text-2xl font-medium text-zinc-500">Prix total</span>
            </div>
          </div>
        </div>
      ) : (
        <p>Aucun véhicule sélectionné</p>
      )}
      <p className="text-2xl font-medium text-zinc-500">Vous pourrez confirmer votre trajet après le paiement.</p>
      <div className="flex flex-col gap-8">
        <Field className="form-field">
          <Label className="form-label">Nom du titulaire de la carte</Label>
          <Input
            type="text"
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
            placeholder="Ex : Marie Dupont"
            className="form-input"
          ></Input>
        </Field>

        <Field className="form-field">
          <Label className="form-label">Numéro de carte</Label>
          <Input
            type="text"
            value={cardNumber}
            onChange={(e) => {
              const formatted = formatCardNumber(e.target.value);
              setCardNumber(formatted);
            }}
            inputMode="numeric"
            pattern="\d*"
            placeholder="Ex : 1234 1234 1234 1234"
            className="form-input"
          ></Input>
        </Field>

        <Field className="form-field">
          <Label className="form-label">Date d&apos;expiration</Label>
          <Input
            type="text"
            value={cardExpiration}
            onChange={(e) => {
              const formatted = formatExpirationDate(e.target.value);
              setCardExpiration(formatted);
            }}
            inputMode="numeric"
            pattern="\d*"
            placeholder="Ex : 09/2026"
            className="form-input"
          ></Input>
        </Field>

        <Field className="form-field">
          <Label className="form-label">CVC</Label>
          <Input
            type="text"
            value={cardCvc}
            onChange={(e) => {
              const cleaned = e.target.value.replace(/\D/g, "").substring(0, 4);
              setCardCvc(cleaned);
            }}
            inputMode="numeric"
            pattern="\d*"
            placeholder="Ex : 123"
            className="form-input"
          ></Input>
        </Field>
      </div>
      <CloseButton onClick={handleConfirm} disabled={!isValid} className="btn-primary">
        Confirmer les informations
      </CloseButton>
    </div>
  );
}
