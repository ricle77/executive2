import { useState } from "react";
import { countSelectedSeats, isSeatSelected, toggleSeat } from "./bitflags";
import { CloseButton } from "@headlessui/react";
import { ArrowUpIcon } from "@heroicons/react/24/solid";

export default function SeatSelection({
  vehicle,
  onVehicleSelect,
}: {
  vehicle: any;
  onVehicleSelect: (vehicle: string) => void;
}) {
  const [selectedSeats, setSelectedSeats] = useState<number>(0);

  const handleSeatClick = (seatNumber: number) => {
    // Toggle seat state (selected <-> not selected)
    const newSelectedSeats = toggleSeat(selectedSeats, seatNumber);
    setSelectedSeats(newSelectedSeats);

    // Update hidden form field
    const hiddenInput = document.getElementById("selected_seats") as HTMLInputElement;
    if (hiddenInput) {
      hiddenInput.value = newSelectedSeats.toString();
    }
  };

  const getSeatDisplay = (seatNumber: number) => {
    const isSelected = isSeatSelected(selectedSeats, seatNumber);

    if (isSelected) {
      return <img src="/icons/seat-selected.svg" className="size-20" alt="Siège sélectionné" />;
    }

    return <img src="/icons/seat-default.svg" className="size-20" alt="Siège disponible" />;
  };

  const handleConfirm = () => {
    onVehicleSelect(vehicle.name);
    console.log("Selected vehicle:", vehicle.name);
    console.log("Selected seats (bitflags):", selectedSeats);
    console.log("Selected seats (binary):", selectedSeats.toString(2).padStart(8, "0"));
  };

  const selectedCount = countSelectedSeats(selectedSeats);

  return (
    <div className="flex flex-col gap-8 p-12">
      <div className="rounded-2xl border border-zinc-300">
        {/* Vehicle === "Berline" */}
        {vehicle.name === "Berline" && (
          <div className="flex flex-col items-center p-10 gap-8">
            <div className="flex gap-2">
              <ArrowUpIcon className="w-8" />
              <span className="text-3xl font-semibold text-zinc-500">Avant du véhicule</span>
              <ArrowUpIcon className="w-8" />
            </div>

            <div className="flex flex-col items-center px-8 py-16 gap-16 border border-zinc-500 rounded-xl">
              {/* First row - Driver + Seat 1 */}
              <div className="flex gap-4">
                <img src="/icons/driver-wheel.svg" className="size-20" alt="Chauffeur" />

                <button type="button" onClick={() => handleSeatClick(1)}>
                  {getSeatDisplay(1)}
                </button>
              </div>

              {/* Second row - Seats 2, 3, 4 */}
              <div className="flex gap-4">
                <button type="button" onClick={() => handleSeatClick(2)}>
                  {getSeatDisplay(2)}
                </button>

                <button type="button" onClick={() => handleSeatClick(3)}>
                  {getSeatDisplay(3)}
                </button>

                <button type="button" onClick={() => handleSeatClick(4)}>
                  {getSeatDisplay(4)}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Vehicle === "Monospace" */}
        {vehicle.name === "Monospace" && (
          <div className="flex flex-col items-center p-10 gap-8">
            <div className="flex gap-2">
              <ArrowUpIcon className="w-8" />
              <span className="text-3xl font-semibold text-zinc-500">Avant du véhicule</span>
              <ArrowUpIcon className="w-8" />
            </div>

            <div className="flex flex-col items-center p-8 gap-8 border border-zinc-500 rounded-xl">
              {/* First row - Driver + Seat 1 */}
              <div className="flex gap-4">
                <img src="/icons/driver-wheel.svg" className="size-20" alt="Chauffeur" />

                <button type="button" onClick={() => handleSeatClick(1)}>
                  {getSeatDisplay(1)}
                </button>
              </div>

              {/* Second row - Seats 2, 3, 4 */}
              <div className="flex gap-4">
                <button type="button" onClick={() => handleSeatClick(2)}>
                  {getSeatDisplay(2)}
                </button>

                <button type="button" onClick={() => handleSeatClick(3)}>
                  {getSeatDisplay(3)}
                </button>

                <button type="button" onClick={() => handleSeatClick(4)}>
                  {getSeatDisplay(4)}
                </button>
              </div>

              {/* Third row - Seats 5, 6 */}
              <div className="flex gap-4">
                <button type="button" onClick={() => handleSeatClick(5)}>
                  {getSeatDisplay(5)}
                </button>

                <button type="button" onClick={() => handleSeatClick(6)}>
                  {getSeatDisplay(6)}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Vehicle === "Minibus" */}
        {vehicle.name === "Minibus" && (
          <div className="flex flex-col items-center justify-center p-10 gap-8">
            <div className="flex gap-2">
              <ArrowUpIcon className="w-8" />
              <span className="text-3xl font-semibold text-zinc-500">Avant du véhicule</span>
              <ArrowUpIcon className="w-8" />
            </div>

            <div className="flex flex-col items-center p-8 gap-8 border border-zinc-500 rounded-xl">
              {/* First row - Driver + Seats 1, 2 */}
              <div className="flex gap-4">
                <img src="/icons/driver-wheel.svg" className="size-20" alt="Chauffeur" />

                <button type="button" onClick={() => handleSeatClick(1)}>
                  {getSeatDisplay(1)}
                </button>

                <button type="button" onClick={() => handleSeatClick(2)}>
                  {getSeatDisplay(2)}
                </button>
              </div>

              {/* Second row - Seats 3, 4, 5 */}
              <div className="flex gap-4">
                <button type="button" onClick={() => handleSeatClick(3)}>
                  {getSeatDisplay(3)}
                </button>

                <button type="button" onClick={() => handleSeatClick(4)}>
                  {getSeatDisplay(4)}
                </button>

                <button type="button" onClick={() => handleSeatClick(5)}>
                  {getSeatDisplay(5)}
                </button>
              </div>

              {/* Third row - Seats 6, 7, 8 */}
              <div className="flex gap-4">
                <button type="button" onClick={() => handleSeatClick(6)}>
                  {getSeatDisplay(6)}
                </button>

                <button type="button" onClick={() => handleSeatClick(7)}>
                  {getSeatDisplay(7)}
                </button>

                <button type="button" onClick={() => handleSeatClick(8)}>
                  {getSeatDisplay(8)}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Icons legend */}
        <div className="w-full grid grid-cols-2 gap-4 p-4 bg-zinc-50 rounded-b-2xl border border-zinc-300">
          <div className="flex items-center gap-4 ml-16">
            <img src="/icons/driver-wheel.svg" className="size-12" alt="Chauffeur" />
            <span className="text-xl font-medium text-zinc-500">Chauffeur</span>
          </div>
          <div className="flex items-center gap-4 ml-16">
            <img src="/icons/seat-selected.svg" className="size-12" alt="Siège sélectionné" />
            <span className="text-xl font-medium text-zinc-500">Sélectionné</span>
          </div>
          <div className="flex items-center gap-4 ml-16">
            <img src="/icons/seat-default.svg" className="size-12" alt="Siège disponible" />
            <span className="text-xl font-medium text-zinc-500">Disponible</span>
          </div>
          <div className="flex items-center gap-4 ml-16">
            <img src="/icons/seat-disabled.svg" className="size-12" alt="Siège indisponible" />
            <span className="text-xl font-medium text-zinc-500">Indisponible</span>
          </div>
        </div>
      </div>

      {/* Number of seats chosen */}
      <div className="text-center">
        <p className="text-3xl font-semibold text-zinc-700">
          {selectedCount} siège{selectedCount > 1 ? "s" : ""} sélectionné{selectedCount > 1 ? "s" : ""}
        </p>
      </div>

      {/* Confirm button */}
      <CloseButton className="btn-primary" onClick={handleConfirm} disabled={selectedCount === 0}>
        Confirmer la sélection
      </CloseButton>
    </div>
  );
}
