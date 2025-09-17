import { useCallback, useEffect, useMemo, useState } from "react";
import { countSelectedSeats } from "../../utils/rideOrder/bitflags";
import SeatSelection from "./SeatSelection";

interface SharedRideStep2Props {
  currentStep: number;
  onValidation?: (isValid: boolean) => void;
}

export default function SharedRideStep2({
  currentStep,
  onValidation,
}: SharedRideStep2Props) {
  const [selectedSeats, setSelectedSeats] = useState<string>("");

  const passengersCount = useMemo(() => {
    if (typeof window === "undefined") return null;

    const passengersInput = document.getElementById(
      "passengersId",
    ) as HTMLInputElement;

    if (!passengersInput || !passengersInput.value) return 1;

    return parseInt(passengersInput.value, 10);
  }, []);

  // Validation of the step
  const validateStep = useCallback(() => {
    const hasSeats = selectedSeats !== "";

    let isValid = hasSeats;

    if (isValid && passengersCount) {
      const selectedSeatsCount = countSelectedSeats(
        parseInt(selectedSeats, 10),
      );
      isValid = selectedSeatsCount === passengersCount;
    }

    if (onValidation) onValidation(isValid);
  }, [selectedSeats, passengersCount, onValidation]);

  useEffect(() => {
    validateStep();
  }, [validateStep]);

  return (
    <div className={currentStep === 2 ? "" : "hidden"}>
      {/* Hidden inputs */}
      <input type="hidden" name="selected_vehicle" value="Minibus" />
      <input type="hidden" name="selected_seats" value={selectedSeats} />

      <div className="flex flex-col px-16 pt-16 gap-12">
        <SeatSelection onSeatsSelect={setSelectedSeats} />
      </div>
    </div>
  );
}
