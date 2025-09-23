import { FaceSmileIcon, UsersIcon } from "@heroicons/react/24/solid";
import { useCallback, useMemo, useState } from "react";
import Counter from "@/components/Counter";

interface RideStep3Props {
  currentStep: number;
}

export default function RideStep3({ currentStep }: RideStep3Props) {
  const [childSeatsCount, setChildSeatsCount] = useState<number>(0);
  const [boosterSeatsCount, setBoosterSeatsCount] = useState<number>(0);

  // ⚠️ Is there a better solution than currentStep in dependancy? Might need a rework here:
  // This issue was that in some steps during the form, the input was null and had no value,
  // resulting in wrong passengerCount

  // Get passengers and luggage count from previous step
  // biome-ignore lint/correctness/useExhaustiveDependencies: DOM element access requires currentStep dependency
  const maxSeat = useMemo(() => {
    if (typeof window !== "undefined") {
      const passengersInput = document.getElementById(
        "passengersId",
      ) as HTMLInputElement;

      if (!passengersInput || !passengersInput.value) return 1;

      return parseInt(passengersInput.value, 10);
    }
    return 1;
  }, [currentStep]);

  const maxChildSeats = useMemo(
    () => Math.max(0, maxSeat - boosterSeatsCount),
    [maxSeat, boosterSeatsCount],
  );
  const maxBoosterSeats = useMemo(
    () => Math.max(0, maxSeat - childSeatsCount),
    [maxSeat, childSeatsCount],
  );

  const incrementChildSeats = useCallback(() => {
    setChildSeatsCount((prevCount) =>
      prevCount < maxChildSeats ? prevCount + 1 : prevCount,
    );
  }, [maxChildSeats]);

  const decrementChildSeats = useCallback(() => {
    setChildSeatsCount((prevCount) =>
      prevCount > 0 ? prevCount - 1 : prevCount,
    );
  }, []);

  const incrementBoosterSeats = useCallback(() => {
    setBoosterSeatsCount((prevCount) =>
      prevCount < maxBoosterSeats ? prevCount + 1 : prevCount,
    );
  }, [maxBoosterSeats]);

  const decrementBoosterSeats = useCallback(() => {
    setBoosterSeatsCount((prevCount) =>
      prevCount > 0 ? prevCount - 1 : prevCount,
    );
  }, []);

  return (
    <div className={currentStep === 3 ? "" : "hidden"}>
      <div className="flex flex-col px-16 pt-16 gap-16">
        <div className="flex flex-col gap-4">
          <Counter
            value={childSeatsCount}
            onIncrement={incrementChildSeats}
            onDecrement={decrementChildSeats}
            min={0}
            max={maxChildSeats}
            icon={<FaceSmileIcon className="w-12 text-[#DBAE06]" />}
            label="Siège(s) cozy"
            text="Nombre de siège(s)"
            name="child_seats"
          />
          <span className="text-2xl font-medium text-zinc-500">
            Pour les enfants de 0 - 15 kg (environ 0 - 3 ans)
          </span>
        </div>

        <div className="flex flex-col gap-4">
          <Counter
            value={boosterSeatsCount}
            onIncrement={incrementBoosterSeats}
            onDecrement={decrementBoosterSeats}
            min={0}
            max={maxBoosterSeats}
            icon={<UsersIcon className="w-12 text-[#DBAE06]" />}
            label="Réhausseur(s)"
            text="Nombre de réhausseur(s)"
            name="booster_seats"
          />
          <span className="text-2xl font-medium text-zinc-500">
            Pour les enfants de 15 - 36 kg (environ 5 - 10 ans)
          </span>
        </div>
      </div>
    </div>
  );
}
