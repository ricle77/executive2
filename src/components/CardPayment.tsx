import { vehicles } from "@/lib/definitions";
import { CloseButton, Field, Input, Label } from "@headlessui/react";
import { BriefcaseIcon, UsersIcon } from "@heroicons/react/24/solid";
import { useCallback, useMemo, useState } from "react";

interface CardPaymentProps {
  pending?: boolean;
  onConfirm?: () => void;
}

export default function CardPayment({ onConfirm }: CardPaymentProps) {
  const [isValid, setIsValid] = useState(false);

  const validateForm = useCallback(() => {
    if (typeof window === "undefined") {
      setIsValid(false);
      return;
    }

    const cardName = (document.querySelector('input[name="card_name"]') as HTMLInputElement)?.value || "";
    const cardNumber = (document.querySelector('input[name="card_number"]') as HTMLInputElement)?.value || "";
    const cardExpiration = (document.querySelector('input[name="card_expiration"]') as HTMLInputElement)?.value || "";
    const cardCvc = (document.querySelector('input[name="card_cvc"]') as HTMLInputElement)?.value || "";

    const isNameValid = cardName.trim().length >= 2;
    const isCardNumberValid = /^\d{16}$/.test(cardNumber.replace(/\s/g, "")); // 16 numbers
    const isCvcValid = /^\d{3,4}$/.test(cardCvc); // 3 numbers
    const isExpirationValid = cardExpiration.trim() !== "";

    setIsValid(isNameValid && isCardNumberValid && isCvcValid && isExpirationValid);
  }, []);

  const handleConfirm = useCallback(() => {
    onConfirm?.();
  }, [onConfirm]);

  const selectedVehicle = useMemo(() => {
    if (typeof window === "undefined") return null;

    const vehicleName = (document.getElementById("selected_vehicle") as HTMLInputElement)?.value;

    return vehicles.find((vehicle) => vehicle.name === vehicleName);
  }, [window]);

  // const passengersInput =
  //   typeof window !== "undefined" ? (document.getElementById("passengersId") as HTMLInputElement | null) : null;
  const passengersInput = useMemo(() => {
    if (typeof window === undefined) return null;

    return (document.getElementById("passengersId") as HTMLInputElement)!;
  }, [window]);
  // const luggagesInput =
  //   typeof window !== "undefined" ? (document.getElementById("luggagesId") as HTMLInputElement | null) : null;
  const luggagesInput = useMemo(() => {
    if (typeof window === undefined) return null;

    return (document.getElementById("luggagesId") as HTMLInputElement)!;
  }, [window]);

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
            name="card_name"
            form="shared-ride-form"
            onChange={validateForm}
            placeholder="Ex : Marie Dupont"
            className="form-input"></Input>
        </Field>

        <Field className="form-field">
          <Label className="form-label">Numéro de carte</Label>
          <Input
            type="text"
            name="card_number"
            inputMode="numeric"
            pattern="\d*"
            form="shared-ride-form"
            onChange={validateForm}
            placeholder="Ex : 1234 1234 1234 1234"
            className="form-input"></Input>
        </Field>

        <Field className="form-field">
          <Label className="form-label">Date d&apos;expiration</Label>
          <Input
            type="month"
            name="card_expiration"
            form="shared-ride-form"
            onChange={validateForm}
            min={new Date().toISOString().slice(0, 7)}
            className="form-input"></Input>
        </Field>

        <Field className="form-field">
          <Label className="form-label">CVC</Label>
          <Input
            type="text"
            name="card_cvc"
            inputMode="numeric"
            pattern="\d*"
            form="shared-ride-form"
            onChange={validateForm}
            placeholder="Ex : 123"
            className="form-input"></Input>
        </Field>
      </div>
      <CloseButton onClick={handleConfirm} disabled={!isValid} className="btn-primary">
        Confirmer les informations
      </CloseButton>
    </div>
  );
}
