import { useCallback, useEffect, useMemo, useState } from "react";
import { countSelectedSeats } from "../../backup/seatSelection/bitflags";
import SeatDisplay from "./SeatDisplay";

interface SharedRideStep2Props {
  currentStep: number;
}

export default function SharedRideStep2({
  currentStep,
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

  return (
    <div className={currentStep === 2 ? "" : "hidden"}>
      {/* Hidden inputs */}
      <input type="hidden" name="selected_vehicle" value="Minibus" />
      <input type="hidden" name="selected_seats" value={selectedSeats} />

      <div className="flex flex-col px-16 pt-16 gap-12">
        <SeatDisplay onSeatsSelect={setSelectedSeats} />
      </div>
    </div>
  );
}
