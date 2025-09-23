import { ArrowUpIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  countSelectedSeats,
  isSeatSelected,
  toggleSeat,
} from "../../backup/seatSelection/bitflags";

interface SeatSelectionProps {
  onSeatsSelect: (seats: string) => void;
}

// Vehicle layout (can be expanded for more vehicles)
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

export default function SeatSelection({ onSeatsSelect }: SeatSelectionProps) {
  // State to manage selected seats
  const [selectedSeats, setSelectedSeats] = useState<number>(0);

  // Variables to manage the number of passengers and seats
  const passengersCount = useMemo(() => {
    if (typeof window === "undefined") return null;

    const passengersInput = document.getElementById(
      "passengersId",
    ) as HTMLInputElement;

    if (!passengersInput || !passengersInput.value) return 1;

    return parseInt(passengersInput.value, 10);
  }, []);

  const selectedCount = useMemo(
    () => countSelectedSeats(selectedSeats),
    [selectedSeats],
  );

  // Seats management handlers
  const handleSeatClick = useCallback(
    (seatNumber: number) => {
      const newSeats = toggleSeat(selectedSeats, seatNumber);
      setSelectedSeats(newSeats);
      onSeatsSelect(newSeats.toString());
    },
    [selectedSeats, onSeatsSelect],
  );

  useEffect(() => {
    onSeatsSelect(selectedSeats.toString());
  }, [selectedSeats, onSeatsSelect]);

  const handleSeatDisplay = useCallback(
    (seatNumber: number) => {
      const isSelected = isSeatSelected(selectedSeats, seatNumber);

      if (isSelected) {
        return (
          <Image
            src="/icons/seat-selected.svg"
            width={80}
            height={80}
            alt="Siège sélectionné"
          />
        );
      }

      return (
        <Image
          src="/icons/seat-default.svg"
          width={80}
          height={80}
          alt="Siège disponible"
        />
      );
    },
    [selectedSeats],
  );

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
      return (
        <button type="button" onClick={() => handleSeatClick(seat.number)}>
          {handleSeatDisplay(seat.number)}
        </button>
      );
    }

    return null;
  };

  return (
    <div className="flex flex-col gap-12">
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
          {selectedCount} siège{selectedCount > 1 ? "s" : ""} sélectionné
          {selectedCount > 1 ? "s" : ""}
        </p>
        {passengersCount === null ? (
          <p className="text-4xl font-medium text-red-500">
            Erreur : le nombre de passagers n&apos;a pas été récupéré.
          </p>
        ) : (
          <p className="text-4xl font-medium text-zinc-500">
            ({passengersCount} siège{passengersCount > 1 ? "s" : ""} requis)
          </p>
        )}
      </div>
    </div>
  );
}
