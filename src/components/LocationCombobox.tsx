import { Combobox, ComboboxInput, ComboboxOption, ComboboxOptions, Field, Label } from "@headlessui/react";
import { MapPinIcon } from "@heroicons/react/24/solid";
import { useMemo, useState } from "react";

interface LocationComboboxProps {
  label: string;
  value: string | null;
  name: string;
  placeholder: string;
  places: { id: number; name: string }[] | string[];
  onChange: (value: string | null) => void;
}

export default function LocationCombobox({ label, value, name, placeholder, places, onChange }: LocationComboboxProps) {
  const [query, setQuery] = useState("");

  const filteredPlaces = useMemo(() => {
    if (typeof places[0] === "string") return []; // 🚧

    // @ts-expect-error 🚧
    return query === "" ? places : places.filter((place) => place.name.toLowerCase().includes(query.toLowerCase()));
  }, [query, places]);

  return (
    <Field className="form-field">
      <Label className="form-label">{label}</Label>
      <Combobox immediate value={value} name={name} onChange={onChange} onClose={() => setQuery("")}>
        <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
          <MapPinIcon className="w-12 text-[#DBAE06]" />

          <ComboboxInput
            displayValue={(place: string) => place}
            placeholder={placeholder}
            onChange={(event) => setQuery(event.target.value)}
            className="flex-1 text-3xl outline-none"
          />
          <ComboboxOptions
            anchor="bottom"
            className="z-10 w-(--input-width)@ overflow-auto text-3xl text-zinc-900 bg-white border border-zinc-300 rounded-2xl shadow-lg empty:invisible"
          >
            {filteredPlaces.map((place) => (
              <ComboboxOption
                key={crypto.randomUUID()}
                value={place}
                className="relative pl-8 py-4 text-zinc-700 data-focus:bg-zinc-100"
              >
                {/* 🚧 {place} */} 🚧
              </ComboboxOption>
            ))}
          </ComboboxOptions>
        </div>
      </Combobox>
    </Field>
  );
}
