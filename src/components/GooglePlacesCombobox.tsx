"use client";

import { Combobox, ComboboxInput, ComboboxOption, ComboboxOptions, Field, Label } from "@headlessui/react";
import { MapPinIcon } from "@heroicons/react/24/solid";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { predictPlaces } from "@/utils/google/action";

interface GooglePlacesComboboxProps {
  label: string;
  name: string;
  placeholder: string;
  value: string | null;
  onChange: (value: string | null) => void;
}

interface PlaceSuggestion {
  placePrediction: {
    placeId: string;
    text: { text: string };
  };
}

export default function GooglePlacesCombobox({ label, name, placeholder, value, onChange }: GooglePlacesComboboxProps) {
  const [suggestions, setSuggestions] = useState<PlaceSuggestion[]>([]);
  const [sessionToken, setSessionToken] = useState<string>(crypto.randomUUID());
  const fetchSuggestions = useCallback(
    async (input: string) => {
      if (!input.trim()) {
        setSuggestions([]);
        return;
      }

      const { data } = await predictPlaces(input, sessionToken);

      if (data) {
        setSuggestions(data.slice(0, 5));
      } else {
        setSuggestions([]);
      }
    },
    [sessionToken],
  );

  return (
    <Field className="form-field">
      <Label className="form-label">{label}</Label>
      <Combobox
        immediate
        value={value}
        name={name}
        onChange={(val) => {
          onChange(val);
          setSessionToken(crypto.randomUUID());
        }}
      >
        <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
          <MapPinIcon className="w-12 text-[#35655D]" />

          <ComboboxInput
            displayValue={(place: string) => place ?? ""}
            placeholder={placeholder}
            onChange={(event) => fetchSuggestions(event.target.value)}
            className="flex-1 text-3xl outline-none"
          />
          <ComboboxOptions
            anchor="bottom"
            className="z-10 w-(--input-width)@ overflow-auto text-3xl text-zinc-900 bg-white border border-zinc-300 rounded-2xl shadow-lg empty:invisible"
          >
            {suggestions.map((suggestion) => (
              <ComboboxOption
                key={suggestion.placePrediction.placeId}
                value={suggestion.placePrediction.text.text}
                className="relative pl-8 py-4 text-zinc-700 data-focus:bg-zinc-100"
              >
                {suggestion.placePrediction.text.text}
              </ComboboxOption>
            ))}
          </ComboboxOptions>
        </div>
      </Combobox>
    </Field>
  );
}
