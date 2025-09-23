import { useState } from "react";
import SeatDisplay from "./SeatDisplay";

interface SharedRideStep2Props {
  currentStep: number;
}

export default function SharedRideStep2({ currentStep }: SharedRideStep2Props) {
  const [selectedSeats, setSelectedSeats] = useState<string>("");

  return (
    <div className={currentStep === 2 ? "" : "hidden"}>
      {/* Hidden inputs */}
      <input type="hidden" name="selected_vehicle" value="Minibus" />
      <input type="hidden" name="selected_seats" value={selectedSeats} />

      <div className="flex flex-col px-16 pt-16 gap-12">
        <SeatDisplay
          currentStep={currentStep}
          onSeatsSelect={setSelectedSeats}
        />
      </div>
    </div>
  );
}
