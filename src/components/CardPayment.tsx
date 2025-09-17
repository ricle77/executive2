import { Button, Field, Input, Label } from "@headlessui/react";
import { useCallback, useEffect, useState } from "react";

interface CardPaymentProps {
  pending?: boolean;
  formId?: string;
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
    return `${limited.substring(0, 2)}/${limited.substring(2)}`;
  }

  return limited;
};

export default function CardPayment({ formId }: CardPaymentProps) {
  // States to manage card information
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiration, setCardExpiration] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  // State to manage form validity
  const [isValid, setIsValid] = useState(false);

  // Validate form fields
  const validateForm = useCallback(() => {
    const isNameValid = cardName.trim().length >= 4;
    const isCardNumberValid = /^\d{15,16}$/.test(cardNumber.replace(/\s/g, ""));
    const isCvcValid = /^\d{3,4}$/.test(cardCvc);
    const isExpirationValid = /^\d{2}\/\d{4}$/.test(cardExpiration);

    setIsValid(
      isNameValid && isCardNumberValid && isCvcValid && isExpirationValid,
    );
  }, [cardName, cardNumber, cardExpiration, cardCvc]);

  useEffect(() => {
    validateForm();
  }, [validateForm]);

  return (
    <div className="flex flex-col p-4 gap-12">
      {/* Hidden inputs */}
      <input type="hidden" name="card_name" form={formId} value={cardName} />
      <input
        type="hidden"
        name="card_number"
        form={formId}
        value={cardNumber.replace(/\s/g, "")}
      />
      <input
        type="hidden"
        name="card_expiration"
        form={formId}
        value={cardExpiration}
      />
      <input type="hidden" name="card_cvc" form={formId} value={cardCvc} />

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
      <Button
        type="submit"
        form={formId}
        disabled={!isValid}
        className="btn-secondary"
      >
        Payer et finaliser la commande
      </Button>
    </div>
  );
}
