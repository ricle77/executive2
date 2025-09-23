import { ArrowUpIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import { useEffect, useMemo } from "react";

interface SeatDisplayProps {
  currentStep: number;
  onSeatsSelect: (seats: string) => void;
}

export default function SeatDisplay({
  currentStep,
  onSeatsSelect,
}: SeatDisplayProps) {
  // ⚠️ Is there a better solution than currentStep in dependancy? Might need a rework here:
  // This issue was that in some steps during the form, the input was null and had no value,
  // resulting in wrong passengerCount

  // Variables to manage the number of passengers and seats
  // biome-ignore lint/correctness/useExhaustiveDependencies: DOM element access requires currentStep dependency
  const passengersCount = useMemo(() => {
    if (typeof window === "undefined") return 1;
    const passengersInput = document.getElementById(
      "passengersId",
    ) as HTMLInputElement;
    if (!passengersInput || !passengersInput.value) return 1;
    return parseInt(passengersInput.value, 10);
  }, [currentStep]);

  // Seats randomly selected depending on the number of passengers
  const getSeatsForPassengers = (count: number): number[] => {
    switch (count) {
      case 1:
        return [2];
      case 2:
        return [1, 2];
      case 3:
        return [2, 4, 5];
      case 4:
        return [2, 5, 7, 8];
      case 5:
        return [1, 2, 4, 7, 8];
      case 6:
        return [1, 2, 3, 5, 7, 8];
      case 7:
        return [1, 2, 3, 4, 5, 7, 8];
      case 8:
        return [1, 2, 3, 4, 5, 6, 7, 8];
      default:
        return [2, 3];
    }
  };

  const hardcodedSelectedSeats = getSeatsForPassengers(passengersCount);

  // Vehicle layout
  const vehicleLayout = {
    rows: [
      [
        { type: "driver" },
        { type: "seat", number: 1 },
        { type: "seat", number: 2 },
      ],
      [
        { type: "seat", number: 3 },
        { type: "seat", number: 4 },
        { type: "seat", number: 5 },
      ],
      [
        { type: "seat", number: 6 },
        { type: "seat", number: 7 },
        { type: "seat", number: 8 },
      ],
    ],
  };

  useEffect(() => {
    const seatsString = hardcodedSelectedSeats.join(",");
    onSeatsSelect(seatsString);
  }, [onSeatsSelect, hardcodedSelectedSeats]);

  // Render seat based on its type
  const renderSeat = (seat: any) => {
    if (seat.type === "driver") {
      return (
        <Image
          src="/icons/driver-wheel.svg"
          width={80}
          height={80}
          alt="Chauffeur"
        />
      );
    }

    if (seat.type === "seat") {
      const isSelected = hardcodedSelectedSeats.includes(seat.number);

      return (
        <div>
          {isSelected ? (
            <Image
              src="/icons/seat-selected.svg"
              width={80}
              height={80}
              alt="Siège sélectionné"
            />
          ) : (
            <Image
              src="/icons/seat-default.svg"
              width={80}
              height={80}
              alt="Siège disponible"
            />
          )}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="rounded-2xl border border-zinc-300">
        {/* Seats display */}
        <div className="flex flex-col items-center p-8 gap-8">
          <div className="flex gap-2">
            <ArrowUpIcon className="w-8" />
            <span className="text-3xl font-semibold text-zinc-500">
              Avant du véhicule
            </span>
            <ArrowUpIcon className="w-8" />
          </div>

          <div className="flex flex-col items-center p-8 gap-8 border border-zinc-500 rounded-xl">
            {vehicleLayout.rows.map((row, rowIndex) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: no issue with index in static lists
              <div key={`row-${rowIndex}`} className="flex gap-4">
                {row.map((seat, seatIndex) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: no issue with index in static lists
                  <div key={`seat-${seatIndex}`}>{renderSeat(seat)}</div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Icons legend */}
        <div className="w-full grid grid-cols-2 gap-4 bg-zinc-50 rounded-b-2xl border border-zinc-300">
          <div className="flex items-center gap-4 mx-auto py-8">
            <Image
              src="/icons/driver-wheel.svg"
              height={48}
              width={48}
              alt="Chauffeur"
            />
            <span className="text-3xl font-medium text-zinc-700">
              Chauffeur
            </span>
          </div>
          <div className="flex items-center gap-4 mx-auto py-8">
            <Image
              src="/icons/seat-selected.svg"
              height={48}
              width={48}
              alt="Siège sélectionné"
            />
            <span className="text-3xl font-medium text-zinc-700">
              Sélectionné
            </span>
          </div>
          <div className="flex items-center gap-4 mx-auto pb-8">
            <Image
              src="/icons/seat-default.svg"
              height={48}
              width={48}
              alt="Siège disponible"
            />
            <span className="text-3xl font-medium text-zinc-700">
              Disponible
            </span>
          </div>
          <div className="flex items-center gap-4 mx-auto pb-8">
            <Image
              src="/icons/seat-disabled.svg"
              height={48}
              width={48}
              alt="Siège indisponible"
            />
            <span className="text-3xl font-medium text-zinc-700">
              Indisponible
            </span>
          </div>
        </div>
      </div>

      {/* Number of seats chosen */}
      <div className="flex items-center justify-center gap-4">
        <p className="text-4xl font-semibold text-zinc-900">
          {hardcodedSelectedSeats.length} siège
          {hardcodedSelectedSeats.length > 1 ? "s" : ""} sélectionné
          {hardcodedSelectedSeats.length > 1 ? "s" : ""}
        </p>
      </div>
    </div>
  );
}
