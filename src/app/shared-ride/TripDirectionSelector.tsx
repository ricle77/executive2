import { Field, Label, Radio, RadioGroup } from "@headlessui/react";
import { ArrowRightIcon } from "@heroicons/react/24/solid";

interface TripDirectionSelectorProps {
  value: string | null;
  name: string;
  onChange: (value: string) => void;
}

const directions = [
  {
    id: "hotel-to-station",
    label: "De l'hôtel vers la Gare de Chantilly",
    from: "Hôtel",
    to: "Gare de Chantilly",
  },
  {
    id: "station-to-hotel",
    label: "De la Gare de Chantilly vers l'hôtel",
    from: "Gare de Chantilly",
    to: "Hôtel",
  },
];

export default function TripDirectionSelector({
  value,
  name,
  onChange,
}: TripDirectionSelectorProps) {
  return (
    <Field className="form-field">
      <Label className="form-label">Sens du trajet aller</Label>
      {value ? (
        <RadioGroup
          value={value}
          name={name}
          onChange={onChange}
          className="flex flex-col gap-4"
        >
          {directions.map((direction) => (
            <Radio
              key={direction.id}
              value={direction.id}
              className="group flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl cursor-pointer data-checked:bg-yellow-50 data-checked:border-[#DBAE06] data-checked:border-2 hover:bg-zinc-50"
            >
              {/* Radio button circle */}
              <div className="w-8 h-8 border-2 border-zinc-300 rounded-full flex items-center justify-center group-data-checked:border-[#DBAE06]">
                <div className="w-4 h-4 bg-[#DBAE06] rounded-full opacity-0 group-data-checked:opacity-100"></div>
              </div>

              {/* Direction content */}
              <div className="flex-1 grid grid-cols-5 items-center">
                <span className="col-span-2 text-3xl font-medium text-zinc-900 whitespace-nowrap">
                  {direction.from}
                </span>
                <div className="flex justify-center">
                  <ArrowRightIcon className="size-12 text-[#DBAE06]" />
                </div>
                <span className="col-span-2 text-3xl font-medium text-zinc-900 whitespace-nowrap">
                  {direction.to}
                </span>
              </div>
            </Radio>
          ))}
        </RadioGroup>
      ) : null}
    </Field>
  );
}
