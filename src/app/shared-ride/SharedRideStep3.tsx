import Counter from "@/components/Counter";
import { Field, Label, Textarea } from "@headlessui/react";
import { FaceSmileIcon, UsersIcon } from "@heroicons/react/24/solid";
import { useCallback, useMemo, useState } from "react";

interface SharedRideStep3Props {
  currentStep: number;
}

export default function SharedRideStep3({ currentStep }: SharedRideStep3Props) {
  const [childSeatsCount, setChildSeatsCount] = useState<number>(0);
  const [boosterSeatsCount, setBoosterSeatsCount] = useState<number>(0);

  const maxSeat = useMemo(() => {
    if (currentStep === 3 && typeof window !== 'undefined') {
      const passengersInput = document.getElementById("passengersId") as HTMLInputElement | null;
      return passengersInput ? parseInt(passengersInput.value) || 1 : 1;
    }
    return 1;
  }, [currentStep]);

  const maxChildSeats = useMemo(() => Math.max(0, maxSeat - boosterSeatsCount), [maxSeat, boosterSeatsCount]);
  const maxBoosterSeats = useMemo(() => Math.max(0, maxSeat - childSeatsCount), [maxSeat, childSeatsCount]);

  const incrementChildSeats = useCallback(() => {
    setChildSeatsCount((prevCount) => {
      if (prevCount < maxChildSeats) {
        return prevCount + 1;
      }
      return prevCount;
    });
  }, [maxChildSeats]);

  const decrementChildSeats = useCallback(() => {
    setChildSeatsCount((prevCount) => {
      if (prevCount > 0) {
        return prevCount - 1;
      }
      return prevCount;
    });
  }, []);

  const incrementBoosterSeats = useCallback(() => {
    setBoosterSeatsCount((prevCount) => {
      if (prevCount < maxBoosterSeats) {
        return prevCount + 1;
      }
      return prevCount;
    });
  }, [maxBoosterSeats]);

  const decrementBoosterSeats = useCallback(() => {
    setBoosterSeatsCount((prevCount) => {
      if (prevCount > 0) {
        return prevCount - 1;
      }
      return prevCount;
    });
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
            icon={<FaceSmileIcon className="w-12 text-yellow-300" />}
            label="Siège(s) enfant"
            text="Nombre de siège(s)"
            name="child_seats"
          />
          <span className="text-2xl font-medium text-zinc-500">Pour les enfants de 0 - 15 kg (environ 0 - 3 ans)</span>
        </div>

        <div className="flex flex-col gap-4">
          <Counter
            value={boosterSeatsCount}
            onIncrement={incrementBoosterSeats}
            onDecrement={decrementBoosterSeats}
            min={0}
            max={maxBoosterSeats}
            icon={<UsersIcon className="w-12 text-yellow-300" />}
            label="Siège(s) de rappel"
            text="Nombre de siège(s)"
            name="booster_seats"
          />
          <span className="text-2xl font-medium text-zinc-500">
            Pour les enfants de 15 - 36 kg (environ 5 - 10 ans)
          </span>
        </div>

        <Field className="form-field">
          <Label className="form-label">Instructions</Label>
          <Textarea
            name="instructions"
            placeholder="Laissez un message à votre chauffeur si besoin."
            className="form-textarea h-48"
          ></Textarea>
        </Field>
      </div>
    </div>
  );
}
