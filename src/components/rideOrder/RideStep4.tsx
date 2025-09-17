import { Field, Input, Label } from "@headlessui/react";
import { useCallback } from "react";

interface RideStep4Props {
  currentStep: number;
  onValidation?: (isValid: boolean) => void;
}

export default function RideStep4({
  currentStep,
  onValidation,
}: RideStep4Props) {
  // Validation of the step
  const validateStep = useCallback(() => {
    if (typeof window === "undefined") {
      if (onValidation) onValidation(false);
      return;
    }

    const firstName =
      (document.querySelector('input[name="first_name"]') as HTMLInputElement)
        ?.value || "";
    const lastName =
      (document.querySelector('input[name="last_name"]') as HTMLInputElement)
        ?.value || "";
    const email =
      (document.querySelector('input[name="email"]') as HTMLInputElement)
        ?.value || "";
    const phone =
      (document.querySelector('input[name="phone"]') as HTMLInputElement)
        ?.value || "";

    const allFieldsFilled =
      firstName.trim() !== "" &&
      lastName.trim() !== "" &&
      email.trim() !== "" &&
      phone.trim() !== "";

    if (onValidation) onValidation(allFieldsFilled);
  }, [onValidation]);

  return (
    <div className={currentStep === 4 ? "" : "hidden"}>
      <div className="flex flex-col px-16 pt-16 gap-12">
        <Field className="form-field">
          <Label className="form-label">Prénom</Label>
          <Input
            type="text"
            name="first_name"
            onChange={validateStep}
            placeholder="Ex : Marie"
            className="form-input"
            required
          ></Input>
        </Field>

        <Field className="form-field">
          <Label className="form-label">Nom</Label>
          <Input
            type="text"
            name="last_name"
            onChange={validateStep}
            placeholder="Ex : Dupont"
            className="form-input"
            required
          ></Input>
        </Field>

        <Field className="form-field">
          <Label className="form-label">Email</Label>
          <Input
            type="email"
            name="email"
            onChange={validateStep}
            placeholder="Ex : marie.dupont@gmail.com"
            className="form-input"
            required
          ></Input>
        </Field>

        <div className="flex flex-col gap-4">
          <Field className="form-field">
            <Label className="form-label">Téléphone</Label>
            <Input
              type="text"
              name="phone"
              onChange={validateStep}
              placeholder="Ex : +33 6 12 34 56 78"
              className="form-input"
              required
            ></Input>
          </Field>
          <span className="text-2xl font-medium text-zinc-500">
            Veuillez fournir votre numéro de téléphone afin que notre chauffeur
            puisse vous joindre si nécessaire.
          </span>
        </div>
      </div>
    </div>
  );
}
