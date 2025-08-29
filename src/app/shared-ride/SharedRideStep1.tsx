import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Field,
  Label,
  Input,
  Tab,
  TabGroup,
  TabList,
  TabPanel,
  TabPanels,
  Combobox,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react";
import { BriefcaseIcon, CalendarDaysIcon, MapPinIcon, UsersIcon } from "@heroicons/react/24/solid";
import Counter from "@/components/Counter";

interface SharedRideStep1Props {
  currentStep: number;
  onValidation?: (isValid: boolean) => void;
}

// ⏱️ Temporary, waiting for database usage
const places = [
  { id: 1, name: "Hôtel Ibis" },
  { id: 2, name: "Formule 1" },
  { id: 3, name: "Mama Shelter" },
  { id: 4, name: "Sofitel" },
  { id: 5, name: "Aéroport CDG" },
  { id: 6, name: "Aéroport Le Bourget" },
  { id: 7, name: "Aéroport Orly" },
];

export default function SharedRideStep1({ currentStep, onValidation }: SharedRideStep1Props) {
  // Selected tab state
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  // Comboboxes states
  const [departQuery, setDepartQuery] = useState("");
  const [selectedDepart, setSelectedDepart] = useState<string | null>(null);

  const [destinationQuery, setDestinationQuery] = useState("");
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);

  // Dates refs
  const dateTimeRef = useRef<HTMLInputElement>(null);
  const dateTimeReturnRef = useRef<HTMLInputElement>(null);

  // Passengers & luggages buttons states
  const [passengersCount, setPassengersCount] = useState<number>(1);
  const [luggagesCount, setLuggagesCount] = useState<number>(0);

  // Comboboxes functions
  const filteredDeparts = useMemo(() => {
    return departQuery === ""
      ? places
      : places.filter((place) => place.name.toLowerCase().includes(departQuery.toLowerCase()));
  }, [departQuery]);

  const filteredDestinations = useMemo(() => {
    return destinationQuery === ""
      ? places
      : places.filter((place) => place.name.toLowerCase().includes(destinationQuery.toLowerCase()));
  }, [destinationQuery]);

  // Passengers & luggages count functions
  const incrementPassengers = useCallback(() => {
    setPassengersCount((prevPassengersCount) => {
      if (prevPassengersCount < 8) {
        return prevPassengersCount + 1;
      }
      return prevPassengersCount;
    });
  }, []);

  const decrementPassengers = useCallback(() => {
    setPassengersCount((prevPassengersCount) => {
      if (prevPassengersCount > 1) {
        const newPassengersCount = prevPassengersCount - 1;

        setLuggagesCount((prevLuggagesCount) =>
          prevLuggagesCount > newPassengersCount ? newPassengersCount : prevLuggagesCount
        );

        return newPassengersCount;
      }
      return prevPassengersCount;
    });
  }, []);

  const incrementLuggages = useCallback(() => {
    setLuggagesCount((prevLuggagesCount) => {
      if (prevLuggagesCount <= passengersCount) {
        return prevLuggagesCount + 1;
      }
      return prevLuggagesCount;
    });
  }, [passengersCount]);

  const decrementLuggages = useCallback(() => {
    setLuggagesCount((prevLuggagesCount) => {
      if (prevLuggagesCount > 0) {
        return prevLuggagesCount - 1;
      }
      return prevLuggagesCount;
    });
  }, []);

  // Validation function
  const validateStep = useCallback(() => {
    const dateValue = dateTimeRef.current?.value || "";
    const hasDate = dateValue.trim() !== "";
    const hasValidPlaces =
      selectedDepart !== null && selectedDestination !== null && selectedDepart !== selectedDestination;

    if (selectedIndex === 0) {
      const isValid = hasValidPlaces && hasDate;
      if (onValidation) onValidation(isValid);
    } else {
      const dateReturnValue = dateTimeReturnRef.current?.value || "";
      const hasReturnDate = dateReturnValue.trim() !== "";
      const hasValidDates = hasDate && hasReturnDate && new Date(dateReturnValue) > new Date(dateValue);
      const isValid = hasValidPlaces && hasValidDates;
      if (onValidation) onValidation(isValid);
    }
  }, [selectedIndex, selectedDepart, selectedDestination, onValidation]);

  useEffect(() => {
    validateStep();
  }, [validateStep]);

  return (
    <div className={currentStep === 1 ? "" : "hidden"}>
      {/* Tabs navigation */}
      <TabGroup selectedIndex={selectedIndex} onChange={setSelectedIndex} className="flex flex-col px-16 pt-16 gap-16">
        <TabList className="flex items-center justify-between px-6 py-4 bg-zinc-50 border border-zinc-300 rounded-3xl">
          <Tab className="px-24 py-6 text-3xl font-medium text-zinc-900 data-selected:bg-white data-selected:border border-zinc-500 rounded-3xl">
            Aller simple
          </Tab>
          <Tab className="px-24 py-6 text-3xl font-medium text-zinc-900 data-selected:bg-white data-selected:border border-zinc-500 rounded-3xl">
            Aller-retour
          </Tab>
        </TabList>

        {/* Tabs content with Form */}
        <TabPanels>
          {/* One-way ride panel */}
          <TabPanel className="flex flex-col gap-12">
            {/* Depart field */}
            <Field className="form-field">
              <Label className="form-label">Départ</Label>
              <Combobox
                immediate
                value={selectedDepart}
                onChange={setSelectedDepart}
                name="depart"
                onClose={() => setDepartQuery("")}
              >
                <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                  <MapPinIcon className="w-12 text-yellow-300" />

                  <ComboboxInput
                    displayValue={(place: string) => place}
                    onChange={(event) => setDepartQuery(event.target.value)}
                    placeholder="Sélectionnez votre point de départ"
                    className="flex-1 text-3xl outline-none"
                  />
                  <ComboboxOptions
                    anchor="bottom"
                    className="z-10 w-[var(--input-width)] overflow-auto text-3xl text-zinc-900 bg-white border border-zinc-300 rounded-2xl shadow-lg empty:invisible"
                  >
                    {filteredDeparts.map((place) => (
                      <ComboboxOption
                        key={place.id}
                        value={place.name}
                        className="relative pl-8 py-4 text-zinc-700 data-focus:bg-zinc-100"
                      >
                        {place.name}
                      </ComboboxOption>
                    ))}
                  </ComboboxOptions>
                </div>
              </Combobox>
            </Field>

            {/* Destination field */}
            <Field className="form-field">
              <Label className="form-label">Destination</Label>
              <Combobox
                immediate
                value={selectedDestination}
                onChange={setSelectedDestination}
                name="destination"
                onClose={() => setDestinationQuery("")}
              >
                <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                  <MapPinIcon className="w-12 text-yellow-300" />
                  <ComboboxInput
                    displayValue={(place: string) => place}
                    onChange={(event) => setDestinationQuery(event.target.value)}
                    placeholder="Sélectionnez votre destination"
                    className="flex-1 text-3xl outline-none"
                  />
                  <ComboboxOptions
                    anchor="bottom"
                    className="z-10 w-[var(--input-width)] overflow-auto text-3xl text-zinc-900 bg-white border border-zinc-300 rounded-2xl shadow-lg empty:invisible"
                  >
                    {filteredDestinations.map((place) => (
                      <ComboboxOption
                        key={place.id}
                        value={place.name}
                        className="relative pl-8 py-4 text-zinc-700 data-focus:bg-zinc-100"
                      >
                        {place.name}
                      </ComboboxOption>
                    ))}
                  </ComboboxOptions>
                </div>
              </Combobox>
            </Field>

            {/* Date time field */}
            <Field className="form-field">
              <Label className="form-label">Date et heure de départ</Label>
              <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                <CalendarDaysIcon className="w-12 text-yellow-300" />

                <Input
                  type="datetime-local"
                  name="date_time"
                  ref={dateTimeRef}
                  onChange={validateStep}
                  className="flex-1 text-3xl outline-none"
                />
              </div>
            </Field>

            {/* Passengers field */}
            <Counter
              value={passengersCount}
              onIncrement={incrementPassengers}
              onDecrement={decrementPassengers}
              min={1}
              max={8}
              icon={<UsersIcon className="w-12 text-yellow-300" />}
              label="Passager(s)"
              text="Nombre de passager(s)"
              name="passengers"
              id="passengersId"
            />

            {/* Luggages field */}
            <Counter
              value={luggagesCount}
              onIncrement={incrementLuggages}
              onDecrement={decrementLuggages}
              min={0}
              max={passengersCount}
              icon={<BriefcaseIcon className="w-12 text-yellow-300" />}
              label="Bagage(s)"
              text="Nombre de bagage(s)"
              name="luggages"
              id="luggagesId"
            />
          </TabPanel>

          {/* Ride with return panel */}
          <TabPanel className="flex flex-col gap-12">
            {/* Depart field */}
            <Field className="form-field">
              <Label className="form-label">Départ</Label>
              <Combobox
                immediate
                value={selectedDepart}
                onChange={setSelectedDepart}
                name="depart"
                onClose={() => setDepartQuery("")}
              >
                <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                  <MapPinIcon className="w-12 text-yellow-300" />
                  <ComboboxInput
                    displayValue={(place: string) => place}
                    onChange={(event) => setDepartQuery(event.target.value)}
                    placeholder="Sélectionnez votre point de départ"
                    className="flex-1 text-3xl outline-none"
                  />
                  <ComboboxOptions
                    anchor="bottom"
                    className="z-10 w-[var(--input-width)] overflow-auto text-3xl text-zinc-900 bg-white border border-zinc-300 rounded-2xl shadow-lg empty:invisible"
                  >
                    {filteredDeparts.map((place) => (
                      <ComboboxOption
                        key={place.id}
                        value={place.name}
                        className="relative pl-8 py-4 text-zinc-700 data-focus:bg-zinc-100"
                      >
                        {place.name}
                      </ComboboxOption>
                    ))}
                  </ComboboxOptions>
                </div>
              </Combobox>
            </Field>

            {/* Destination field */}
            <Field className="form-field">
              <Label className="form-label">Destination</Label>
              <Combobox
                immediate
                value={selectedDestination}
                onChange={setSelectedDestination}
                name="destination"
                onClose={() => setDestinationQuery("")}
              >
                <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                  <MapPinIcon className="w-12 text-yellow-300" />
                  <ComboboxInput
                    displayValue={(place: string) => place}
                    onChange={(event) => setDestinationQuery(event.target.value)}
                    placeholder="Sélectionnez votre destination"
                    className="flex-1 text-3xl outline-none"
                  />
                  <ComboboxOptions
                    anchor="bottom"
                    className="z-10 w-[var(--input-width)] overflow-auto text-3xl text-zinc-900 bg-white border border-zinc-300 rounded-2xl shadow-lg empty:invisible"
                  >
                    {filteredDestinations.map((place) => (
                      <ComboboxOption
                        key={place.id}
                        value={place.name}
                        className="relative pl-8 py-4 text-zinc-700 data-focus:bg-zinc-100"
                      >
                        {place.name}
                      </ComboboxOption>
                    ))}
                  </ComboboxOptions>
                </div>
              </Combobox>
            </Field>

            {/* Date time field */}
            <Field className="form-field">
              <Label className="form-label">Date et heure de départ</Label>
              <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                <CalendarDaysIcon className="w-12 text-yellow-300" />
                <Input
                  type="datetime-local"
                  name="date_time"
                  ref={dateTimeRef}
                  onChange={validateStep}
                  className="flex-1 text-3xl outline-none"
                />
              </div>
            </Field>

            {/* Date time return field */}
            <Field className="form-field">
              <Label className="form-label">Date et heure de retour</Label>
              <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                <CalendarDaysIcon className="w-12 text-yellow-300" />
                <Input
                  type="datetime-local"
                  name="date_time_return"
                  ref={dateTimeReturnRef}
                  onChange={validateStep}
                  className="flex-1 text-3xl outline-none"
                />
              </div>
            </Field>

            {/* Passengers field */}
            <Counter
              value={passengersCount}
              onIncrement={incrementPassengers}
              onDecrement={decrementPassengers}
              min={1}
              max={8}
              icon={<UsersIcon className="w-12 text-yellow-300" />}
              label="Passager(s)"
              text="Nombre de passager(s)"
              name="passengers"
              id="passengersId"
            />

            {/* Luggages field */}
            <Counter
              value={luggagesCount}
              onIncrement={incrementLuggages}
              onDecrement={decrementLuggages}
              min={0}
              max={passengersCount}
              icon={<BriefcaseIcon className="w-12 text-yellow-300" />}
              label="Bagage(s)"
              text="Nombre de bagage(s)"
              name="luggages"
              id="luggagesId"
            />
          </TabPanel>
        </TabPanels>
      </TabGroup>
    </div>
  );
}
