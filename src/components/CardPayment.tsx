import { vehicles } from "@/app/shared-ride/SharedRideStep2";
import { Button, Field, Input, Label } from "@headlessui/react";
import { BriefcaseIcon, UsersIcon } from "@heroicons/react/24/solid";

interface CardPaymentProps {
  pending?: boolean;
}

export default function CardPayment({ pending = false }: CardPaymentProps) {
  const getSelectedVehicle = () => {
    const selectedVehicleInput = document.getElementById("selected_vehicle") as HTMLInputElement;
    const vehicleName = selectedVehicleInput.value;

    return vehicles.find((vehicle) => vehicle.name === vehicleName);
  };

  const selectedVehicle = getSelectedVehicle();
  const passengersInput = document.getElementById("passengersId") as HTMLInputElement | null;
  const luggagesInput = document.getElementById("luggagesId") as HTMLInputElement | null;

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
            placeholder="Ex : Marie Dupont"
            className="form-input"
          ></Input>
        </Field>

        <Field className="form-field">
          <Label className="form-label">Numéro de carte</Label>
          <Input
            type="text"
            name="card_number"
            form="shared-ride-form"
            placeholder="Ex : 1234 1234 1234 1234"
            className="form-input"
          ></Input>
        </Field>

        <Field className="form-field">
          <Label className="form-label">Date d'expiration</Label>
          <Input
            type="text"
            name="card_expiration"
            form="shared-ride-form"
            placeholder="MM / AA"
            className="form-input"
          ></Input>
        </Field>

        <Field className="form-field">
          <Label className="form-label">CVC</Label>
          <Input
            type="text"
            name="card_cvc"
            form="shared-ride-form"
            placeholder="Ex : 123"
            className="form-input"
          ></Input>
        </Field>
      </div>
      <Button type="submit" form="shared-ride-form" disabled={pending} className="btn-primary">
        {pending ? "Traitement..." : "Confirmer et payer"}
      </Button>
    </div>
  );
}
