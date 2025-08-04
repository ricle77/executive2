"use client";

import { useActionState, useState } from "react";
import Form from "next/form";
import { useRouter } from "next/navigation";
import ProgressBar from "@/components/ProgressBar";
import {
  Button,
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
import { rideOrderAction } from "./action";

const stepTitles = [
  "On vous emmène où aujourd'hui ?",
  "Choisissez votre véhicule",
  "Informations passagers",
  "Récapitulatif de votre trajet",
  "Confirmation",
];

const places = [
  { id: 1, name: "Hôtel Ibis" },
  { id: 2, name: "Formule 1" },
  { id: 3, name: "Mama Shelter" },
  { id: 4, name: "Sofitel" },
  { id: 5, name: "Aéroport CDG" },
  { id: 6, name: "Aéroport Le Bourget" },
  { id: 7, name: "Aéroport Orly" },
];

export default function SharedRidePage() {
  // Form navigation states
  const [currentStep, setCurrentStep] = useState<number>(1);
  const router = useRouter();

  // Form action state
  const [message, formAction, pending] = useActionState(rideOrderAction, null);

  // Comboboxes states
  const [departQuery, setDepartQuery] = useState("");
  const [selectedDepart, setSelectedDepart] = useState<string | null>(null);

  const [selectedDepartBis, setSelectedDepartBis] = useState<string | null>(null);

  const [destinationQuery, setDestinationQuery] = useState("");
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);

  // Passengers & luggages buttons states
  const [passengersCount, setPassengersCount] = useState<number>(1);
  const [luggagesCount, setLuggagesCount] = useState<number>(0);

  // Form navigation functions
  const handleBackClick = () => {
    if (currentStep === 1) {
      router.push("/");
    } else {
      setCurrentStep(currentStep - 1);
    }
  };

  // Comboboxes functions
  const filteredDeparts =
    departQuery === ""
      ? places
      : places.filter((place) => place.name.toLowerCase().includes(departQuery.toLowerCase()));
  const filteredDestinations =
    destinationQuery === ""
      ? places
      : places.filter((place) => place.name.toLowerCase().includes(destinationQuery.toLowerCase()));

  // Passengers & luggages count functions
  const incrementPassengers = () => {
    if (passengersCount < 8) {
      setPassengersCount(passengersCount + 1);
    }
  };

  const decrementPassengers = () => {
    if (passengersCount > 1) {
      const newPassengersCount = passengersCount - 1;
      setPassengersCount(newPassengersCount);

      if (luggagesCount > newPassengersCount) {
        setLuggagesCount(newPassengersCount);
      }
    }
  };

  const incrementLuggages = () => {
    if (luggagesCount <= passengersCount) {
      setLuggagesCount(luggagesCount + 1);
    }
  };

  const decrementLuggages = () => {
    if (luggagesCount > 0) {
      setLuggagesCount(luggagesCount - 1);
    }
  };

  return (
    <div className="flex flex-col h-full bg-zinc-900">
      {/* Progress bar + titles */}
      <div className="h-1/3 flex flex-col justify-center gap-16 px-16 pt-28">
        <ProgressBar currentStep={currentStep} />

        {/* Step + title */}
        <div className="flex flex-col gap-8">
          {/* Step */}
          <div className="flex items-center gap-4 text-white">
            <button onClick={handleBackClick}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-12 text-yellow-300"
              >
                <path
                  fillRule="evenodd"
                  d="M11.03 3.97a.75.75 0 0 1 0 1.06l-6.22 6.22H21a.75.75 0 0 1 0 1.5H4.81l6.22 6.22a.75.75 0 1 1-1.06 1.06l-7.5-7.5a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 0 1 1.06 0Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            <p className="text-3xl font-semibold">Étape {currentStep}</p>
          </div>
          <h2 className="text-4xl font-bold text-white">{stepTitles[currentStep - 1]}</h2>
        </div>
      </div>

      {/* Form */}
      <div className="fixed bottom-0 left-0 w-full h-2/3 bg-white rounded-t-4xl">
        <div className="h-full overflow-y-auto">
          <Form action={formAction}>
            {/* ********************************************************************************************************
            *                                         PARTIE 1 : INFOS TRAJET                                          *
            ******************************************************************************************************** */}
            {/* Tabs navigation */}
            <TabGroup className="flex flex-col gap-16 p-16">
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
                <TabPanel className="flex flex-col gap-8">
                  {/* Depart field */}
                  <Field className="form-field">
                    <Label className="form-label">Départ</Label>
                    <Combobox
                      value={selectedDepart}
                      onChange={setSelectedDepart}
                      name="depart"
                      onClose={() => setDepartQuery("")}
                    >
                      <ComboboxInput
                        displayValue={(place: string) => place}
                        onChange={(event) => setDepartQuery(event.target.value)}
                        placeholder="Sélectionnez votre point de départ"
                        className="form-input"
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
                    </Combobox>
                  </Field>

                  {/* Destination field */}
                  <Field className="form-field">
                    <Label className="form-label">Destination</Label>
                    <Combobox
                      value={selectedDestination}
                      onChange={setSelectedDestination}
                      name="destination"
                      onClose={() => setDestinationQuery("")}
                    >
                      <ComboboxInput
                        displayValue={(place: string) => place}
                        onChange={(event) => setDestinationQuery(event.target.value)}
                        placeholder="Sélectionnez votre destination"
                        className="form-input"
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
                    </Combobox>
                  </Field>

                  {/* Date time field */}
                  <Field className="form-field">
                    <Label className="form-label">Date et heure de départ</Label>
                    <Input type="datetime-local" name="date_time" className="form-input" />
                  </Field>

                  {/* Passengers field */}
                  <Field className="flex items-center justify-between px-8 py-6 border border-zinc-300 rounded-2xl">
                    <Label className="form-label">Passager(s)</Label>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={decrementPassengers}
                        disabled={passengersCount === 1}
                        className="w-16 h-16 text-zinc-900 text-3xl font-bold border border-zinc-300 rounded-full active:bg-zinc-100 disabled:opacity-30"
                      >
                        -
                      </button>
                      <span className="text-3xl font-semibold min-w-16 text-center">{passengersCount}</span>
                      <button
                        type="button"
                        onClick={incrementPassengers}
                        disabled={passengersCount === 8}
                        className="w-16 h-16 text-zinc-900 text-3xl font-bold border border-zinc-300 rounded-full active:bg-zinc-100 disabled:opacity-30"
                      >
                        +
                      </button>
                    </div>
                    <input type="hidden" name="passengers" value={passengersCount} />
                  </Field>

                  {/* Luggages field */}
                  <Field className="flex items-center justify-between px-8 py-6 border border-zinc-300 rounded-2xl">
                    <Label className="form-label">Bagage(s)</Label>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={decrementLuggages}
                        disabled={luggagesCount === 0}
                        className="w-16 h-16 text-zinc-900 text-3xl font-bold border border-zinc-300 rounded-full active:bg-zinc-100 disabled:opacity-30"
                      >
                        -
                      </button>
                      <span className="text-3xl font-semibold min-w-16 text-center">{luggagesCount}</span>
                      <button
                        type="button"
                        onClick={incrementLuggages}
                        disabled={luggagesCount === passengersCount}
                        className="w-16 h-16 text-zinc-900 text-3xl font-bold border border-zinc-300 rounded-full active:bg-zinc-100 disabled:opacity-30"
                      >
                        +
                      </button>
                    </div>
                    <input type="hidden" name="luggages" value={luggagesCount} />
                  </Field>

                  {/* <Button type="submit" className="btn-primary">
                    Suivant
                  </Button> */}
                </TabPanel>

                {/* Ride with return panel */}
                <TabPanel className="flex flex-col gap-8">
                  {/* Depart field */}
                  <Field className="form-field">
                    <Label className="form-label">Départ</Label>
                    <Combobox
                      value={selectedDepartBis}
                      onChange={setSelectedDepartBis}
                      name="depart_bis"
                      onClose={() => setDepartQuery("")}
                    >
                      <ComboboxInput
                        displayValue={(place: string) => place}
                        onChange={(event) => setDepartQuery(event.target.value)}
                        placeholder="Sélectionnez votre point de départ"
                        className="form-input"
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
                    </Combobox>
                  </Field>

                  {/* Destination field */}
                  <Field className="form-field">
                    <Label className="form-label">Destination</Label>
                    <Combobox
                      value={selectedDestination}
                      onChange={setSelectedDestination}
                      name="destination_bis"
                      onClose={() => setDestinationQuery("")}
                    >
                      <ComboboxInput
                        displayValue={(place: string) => place}
                        onChange={(event) => setDestinationQuery(event.target.value)}
                        placeholder="Sélectionnez votre destination"
                        className="form-input"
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
                    </Combobox>
                  </Field>

                  {/* Date time field */}
                  <Field className="form-field">
                    <Label className="form-label">Date et heure de départ</Label>
                    <Input type="datetime-local" name="date_time_bis" className="form-input" />
                  </Field>

                  {/* Date time return field */}
                  <Field className="form-field">
                    <Label className="form-label">Date et heure de retour</Label>
                    <Input type="datetime-local" name="date_time_return_bis" className="form-input" />
                  </Field>

                  {/* Passengers field */}
                  <Field className="flex items-center justify-between px-8 py-6 border border-zinc-300 rounded-2xl">
                    <Label className="form-label">Passager(s)</Label>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={decrementPassengers}
                        disabled={passengersCount === 1}
                        className="w-16 h-16 text-zinc-900 text-3xl font-bold border border-zinc-300 rounded-full active:bg-zinc-100 disabled:opacity-30"
                      >
                        -
                      </button>
                      <span className="text-3xl font-semibold min-w-16 text-center">{passengersCount}</span>
                      <button
                        type="button"
                        onClick={incrementPassengers}
                        disabled={passengersCount === 8}
                        className="w-16 h-16 text-zinc-900 text-3xl font-bold border border-zinc-300 rounded-full active:bg-zinc-100 disabled:opacity-30"
                      >
                        +
                      </button>
                    </div>
                    <input type="hidden" name="passengers_bis" value={passengersCount} />
                  </Field>

                  {/* Luggages field */}
                  <Field className="flex items-center justify-between px-8 py-6 border border-zinc-300 rounded-2xl">
                    <Label className="form-label">Bagage(s)</Label>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={decrementLuggages}
                        disabled={luggagesCount === 0}
                        className="w-16 h-16 text-zinc-900 text-3xl font-bold border border-zinc-300 rounded-full active:bg-zinc-100 disabled:opacity-30"
                      >
                        -
                      </button>
                      <span className="text-3xl font-semibold min-w-16 text-center">{luggagesCount}</span>
                      <button
                        type="button"
                        onClick={incrementLuggages}
                        disabled={luggagesCount === passengersCount}
                        className="w-16 h-16 text-zinc-900 text-3xl font-bold border border-zinc-300 rounded-full active:bg-zinc-100 disabled:opacity-30"
                      >
                        +
                      </button>
                    </div>
                    <input type="hidden" name="luggages_bis" value={luggagesCount} />
                  </Field>
                </TabPanel>
              </TabPanels>
            </TabGroup>
            <Button type="submit" className="btn-primary">
              Suivant
            </Button>
          </Form>
        </div>
      </div>
    </div>
  );
}
