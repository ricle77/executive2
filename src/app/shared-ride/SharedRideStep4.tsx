import { Field, Input, Label } from "@headlessui/react";

interface SharedRideStep4Props {
  currentStep: number;
}

export default function SharedRideStep4({ currentStep }: SharedRideStep4Props) {
  return (
    <div className={currentStep === 4 ? "" : "hidden"}>
      <div className="flex flex-col px-16 pt-16 gap-12">
        <Field className="form-field">
          <Label className="form-label">Prénom</Label>
          <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
            <Input
              type="text"
              name="first_name"
              placeholder="Ex : Marie"
              className="flex-1 text-3xl outline-none"
            ></Input>
          </div>
        </Field>

        <Field className="form-field">
          <Label className="form-label">Nom</Label>
          <Input type="text" name="last_name" placeholder="Ex : Dupont" className="form-input"></Input>
        </Field>

        <Field className="form-field">
          <Label className="form-label">Email</Label>
          <Input type="text" name="email" placeholder="Ex : marie.dupont@gmail.com" className="form-input"></Input>
        </Field>

        <div className="flex flex-col gap-4">
          <Field className="form-field">
            <Label className="form-label">Téléphone</Label>
            <Input type="text" name="phone" placeholder="Ex : +33 6 12 34 56 78" className="form-input"></Input>
          </Field>
          <span className="text-2xl font-medium text-zinc-500">Veuillez fournir votre numéro de téléphone afin que notre chauffeur puisse vous joindre si nécessaire.</span>
        </div>
      </div>
    </div>
  );
}
