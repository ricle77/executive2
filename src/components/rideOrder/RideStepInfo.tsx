import { Field, Input, Label } from "@headlessui/react";
import { useCallback, useState } from "react";

import type { RideStep } from "@/lib/definitions";

interface RideStepInfoProps {
  currentStep: RideStep;
  onValidation?: (isValid: boolean) => void;
}

export default function RideStepInfo({ currentStep, onValidation }: Readonly<RideStepInfoProps>) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [mail, setMail] = useState("");
  const [telephone, setTelephone] = useState("");

  const validateStep = useCallback(
    (fn: string, ln: string, m: string, t: string) => {
      const allFieldsFilled = fn.trim() !== "" && ln.trim() !== "" && m.trim() !== "" && t.trim() !== "";
      if (onValidation) onValidation(allFieldsFilled);
    },
    [onValidation],
  );

  return (
    <div className={currentStep === "info" ? "" : "hidden"}>
      <div className="flex flex-col px-16 pt-16 gap-12">
        <Field className="form-field">
          <Label className="form-label">Nom</Label>
          <Input
            type="text"
            name="last_name"
            value={lastName}
            onChange={(e) => {
              setLastName(e.target.value);
              validateStep(firstName, e.target.value, mail, telephone);
            }}
            placeholder="Ex : Dupont"
            className="form-input"
            required
          />
        </Field>

        <Field className="form-field">
          <Label className="form-label">Prénom</Label>
          <Input
            type="text"
            name="first_name"
            value={firstName}
            onChange={(e) => {
              setFirstName(e.target.value);
              validateStep(e.target.value, lastName, mail, telephone);
            }}
            placeholder="Ex : Marie"
            className="form-input"
            required
          />
        </Field>

        <Field className="form-field">
          <Label className="form-label">Email</Label>
          <Input
            type="email"
            name="mail"
            value={mail}
            onChange={(e) => {
              setMail(e.target.value);
              validateStep(firstName, lastName, e.target.value, telephone);
            }}
            placeholder="Ex : marie.dupont@gmail.com"
            className="form-input"
            required
          />
        </Field>

        <div className="flex flex-col gap-4">
          <Field className="form-field">
            <Label className="form-label">Téléphone</Label>
            <Input
              type="text"
              name="telephone"
              value={telephone}
              onChange={(e) => {
                setTelephone(e.target.value);
                validateStep(firstName, lastName, mail, e.target.value);
              }}
              placeholder="Ex : +33 6 12 34 56 78"
              className="form-input"
              required
            />
          </Field>
          <span className="text-2xl font-medium text-zinc-500">
            Veuillez fournir votre numéro de téléphone afin que notre chauffeur puisse vous joindre si nécessaire.
          </span>
        </div>
      </div>

      <input type="hidden" name="personne" value={`${firstName} ${lastName}`} />
      <input type="hidden" name="commentaire" value="" />
    </div>
  );
}
