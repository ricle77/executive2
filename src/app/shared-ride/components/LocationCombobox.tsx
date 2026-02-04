import { Combobox, ComboboxInput, ComboboxOption, ComboboxOptions, Field, Label } from "@headlessui/react";
import { MapPinIcon } from "@heroicons/react/24/solid";
import { useMemo, useState } from "react";
import type { Navette } from "@/lib/navettes";

interface LocationComboboxProps {
  label: string;
  value: string | null;
  name: string;
  placeholder: string;
  destinations: Navette[];
  onChange: (value: Event & KeyboardEvent) => void;
}

export default function LocationCombobox({ label, destinations }: LocationComboboxProps) {
  const [query, setQuery] = useState("");

  const filteredDestinations = useMemo(() => {
    return destinations.filter((destination) => {
      return destination.lieu.toLowerCase().includes(query.toLowerCase());
    });
  }, [destinations, query]);

  return (
    <Field className="form-field">
      <Label className="form-label">{label}</Label>
      <Combobox immediate defaultValue={undefined} onClose={() => {}}>
        <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
          <MapPinIcon className="w-12 text-[#DBAE06]" />

          <ComboboxInput
            placeholder={"Rechercher une destination..."}
            displayValue={(destination: Navette | undefined) => destination?.lieu ?? ""}
            onChange={(event) => setQuery(event.target.value)}
            className="flex-1 text-3xl outline-none"
          />
          <ComboboxOptions
            anchor="bottom"
            className="z-10 w-(--input-width)@ overflow-auto text-3xl text-zinc-900 bg-white border border-zinc-300 rounded-2xl shadow-lg empty:invisible"
          >
            {filteredDestinations.map((destination) => (
              <ComboboxOption
                key={destination.lieu}
                value={destination}
                className="relative pl-8 py-4 text-zinc-700 data-focus:bg-zinc-100"
              >
                {destination.lieu}
              </ComboboxOption>
            ))}
          </ComboboxOptions>
        </div>
      </Combobox>
    </Field>
  );
}
