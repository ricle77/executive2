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
                      <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-12 text-yellow-300"
                        >
                          <path
                            fillRule="evenodd"
                            d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                            clipRule="evenodd"
                          />
                        </svg>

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
                      value={selectedDestination}
                      onChange={setSelectedDestination}
                      name="destination"
                      onClose={() => setDestinationQuery("")}
                    >
                      <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-12 text-yellow-300"
                        >
                          <path
                            fillRule="evenodd"
                            d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                            clipRule="evenodd"
                          />
                        </svg>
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
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-12 text-yellow-300"
                      >
                        <path d="M12.75 12.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM7.5 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM8.25 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM9.75 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM10.5 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM12.75 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM14.25 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM15 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM16.5 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM15 12.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM16.5 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" />
                        <path
                          fillRule="evenodd"
                          d="M6.75 2.25A.75.75 0 0 1 7.5 3v1.5h9V3A.75.75 0 0 1 18 3v1.5h.75a3 3 0 0 1 3 3v11.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3H6V3a.75.75 0 0 1 .75-.75Zm13.5 9a1.5 1.5 0 0 0-1.5-1.5H5.25a1.5 1.5 0 0 0-1.5 1.5v7.5a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5v-7.5Z"
                          clipRule="evenodd"
                        />
                      </svg>

                      <Input type="datetime-local" name="date_time" className="flex-1 text-3xl outline-none" />
                    </div>
                  </Field>

                  {/* Passengers field */}
                  <Field className="flex items-center px-8 py-6 border border-zinc-300 rounded-2xl">
                    <div className="flex flex-1 items-center gap-6">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-12 text-yellow-300"
                      >
                        <path d="M4.5 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM14.25 8.625a3.375 3.375 0 1 1 6.75 0 3.375 3.375 0 0 1-6.75 0ZM1.5 19.125a7.125 7.125 0 0 1 14.25 0v.003l-.001.119a.75.75 0 0 1-.363.63 13.067 13.067 0 0 1-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 0 1-.364-.63l-.001-.122ZM17.25 19.128l-.001.144a2.25 2.25 0 0 1-.233.96 10.088 10.088 0 0 0 5.06-1.01.75.75 0 0 0 .42-.643 4.875 4.875 0 0 0-6.957-4.611 8.586 8.586 0 0 1 1.71 5.157v.003Z" />
                      </svg>

                      <Label className="form-label flex-1">Passager(s)</Label>
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={decrementPassengers}
                          disabled={passengersCount === 1}
                          aria-label="Diminuer le nombre de passagers"
                          className="w-16 h-16 text-zinc-900 text-3xl font-bold border border-zinc-300 rounded-full active:bg-zinc-100 disabled:opacity-30 focus:outline-none focus:ring-2 focus:ring-zinc-500"
                        >
                          -
                        </button>
                        <span className="text-3xl font-semibold min-w-16 text-center">{passengersCount}</span>
                        <button
                          type="button"
                          onClick={incrementPassengers}
                          disabled={passengersCount === 8}
                          aria-label="Augmenter le nombre de passagers"
                          className="w-16 h-16 text-zinc-900 text-3xl font-bold border border-zinc-300 rounded-full active:bg-zinc-100 disabled:opacity-30 focus:outline-none focus:ring-2 focus:ring-zinc-500"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <input type="hidden" name="passengers" value={passengersCount} />
                  </Field>

                  {/* Luggages field */}
                  <Field className="flex items-center justify-between px-8 py-6 border border-zinc-300 rounded-2xl">
                    <div className="flex flex-1 items-center gap-6">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-12 text-yellow-300"
                      >
                        <path
                          fillRule="evenodd"
                          d="M7.5 5.25a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v.205c.933.085 1.857.197 2.774.334 1.454.218 2.476 1.483 2.476 2.917v3.033c0 1.211-.734 2.352-1.936 2.752A24.726 24.726 0 0 1 12 15.75c-2.73 0-5.357-.442-7.814-1.259-1.202-.4-1.936-1.541-1.936-2.752V8.706c0-1.434 1.022-2.7 2.476-2.917A48.814 48.814 0 0 1 7.5 5.455V5.25Zm7.5 0v.09a49.488 49.488 0 0 0-6 0v-.09a1.5 1.5 0 0 1 1.5-1.5h3a1.5 1.5 0 0 1 1.5 1.5Zm-3 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z"
                          clipRule="evenodd"
                        />
                        <path d="M3 18.4v-2.796a4.3 4.3 0 0 0 .713.31A26.226 26.226 0 0 0 12 17.25c2.892 0 5.68-.468 8.287-1.335.252-.084.49-.189.713-.311V18.4c0 1.452-1.047 2.728-2.523 2.923-2.12.282-4.282.427-6.477.427a49.19 49.19 0 0 1-6.477-.427C4.047 21.128 3 19.852 3 18.4Z" />
                      </svg>

                      <Label className="form-label flex-1">Bagage(s)</Label>
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={decrementLuggages}
                          disabled={luggagesCount === 0}
                          aria-label="Diminuer le nombre de bagage(s)"
                          className="w-16 h-16 text-zinc-900 text-3xl font-bold border border-zinc-300 rounded-full active:bg-zinc-100 disabled:opacity-30 focus:outline-none focus:ring-2 focus:ring-zinc-500"
                        >
                          -
                        </button>
                        <span className="text-3xl font-semibold min-w-16 text-center">{luggagesCount}</span>
                        <button
                          type="button"
                          onClick={incrementLuggages}
                          disabled={luggagesCount === passengersCount}
                          aria-label="Augmenter le nombre de bagage(s)"
                          className="w-16 h-16 text-zinc-900 text-3xl font-bold border border-zinc-300 rounded-full active:bg-zinc-100 disabled:opacity-30 focus:outline-none focus:ring-2 focus:ring-zinc-500"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <input type="hidden" name="luggages" value={luggagesCount} />
                  </Field>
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
                      <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-12 text-yellow-300"
                        >
                          <path
                            fillRule="evenodd"
                            d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                            clipRule="evenodd"
                          />
                        </svg>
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
                      value={selectedDestination}
                      onChange={setSelectedDestination}
                      name="destination_bis"
                      onClose={() => setDestinationQuery("")}
                    >
                      <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-12 text-yellow-300"
                        >
                          <path
                            fillRule="evenodd"
                            d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                            clipRule="evenodd"
                          />
                        </svg>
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
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-12 text-yellow-300"
                      >
                        <path d="M12.75 12.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM7.5 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM8.25 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM9.75 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM10.5 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM12.75 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM14.25 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM15 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM16.5 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM15 12.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM16.5 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" />
                        <path
                          fillRule="evenodd"
                          d="M6.75 2.25A.75.75 0 0 1 7.5 3v1.5h9V3A.75.75 0 0 1 18 3v1.5h.75a3 3 0 0 1 3 3v11.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3H6V3a.75.75 0 0 1 .75-.75Zm13.5 9a1.5 1.5 0 0 0-1.5-1.5H5.25a1.5 1.5 0 0 0-1.5 1.5v7.5a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5v-7.5Z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <Input type="datetime-local" name="date_time_bis" className="flex-1 text-3xl outline-none" />
                    </div>
                  </Field>

                  {/* Date time return field */}
                  <Field className="form-field">
                    <Label className="form-label">Date et heure de retour</Label>
                    <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-12 text-yellow-300"
                      >
                        <path d="M12.75 12.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM7.5 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM8.25 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM9.75 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM10.5 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM12.75 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM14.25 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM15 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM16.5 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM15 12.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM16.5 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" />
                        <path
                          fillRule="evenodd"
                          d="M6.75 2.25A.75.75 0 0 1 7.5 3v1.5h9V3A.75.75 0 0 1 18 3v1.5h.75a3 3 0 0 1 3 3v11.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3H6V3a.75.75 0 0 1 .75-.75Zm13.5 9a1.5 1.5 0 0 0-1.5-1.5H5.25a1.5 1.5 0 0 0-1.5 1.5v7.5a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5v-7.5Z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <Input
                        type="datetime-local"
                        name="date_time_return_bis"
                        className="flex-1 text-3xl outline-none"
                      />
                    </div>
                  </Field>

                  {/* Passengers field */}
                  <Field className="flex items-center justify-between px-8 py-6 border border-zinc-300 rounded-2xl">
                    <div className="flex flex-1 items-center gap-6">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-12 text-yellow-300"
                      >
                        <path d="M4.5 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM14.25 8.625a3.375 3.375 0 1 1 6.75 0 3.375 3.375 0 0 1-6.75 0ZM1.5 19.125a7.125 7.125 0 0 1 14.25 0v.003l-.001.119a.75.75 0 0 1-.363.63 13.067 13.067 0 0 1-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 0 1-.364-.63l-.001-.122ZM17.25 19.128l-.001.144a2.25 2.25 0 0 1-.233.96 10.088 10.088 0 0 0 5.06-1.01.75.75 0 0 0 .42-.643 4.875 4.875 0 0 0-6.957-4.611 8.586 8.586 0 0 1 1.71 5.157v.003Z" />
                      </svg>
                      <Label className="form-label flex-1">Passager(s)</Label>
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={decrementPassengers}
                          disabled={passengersCount === 1}
                          aria-label="Diminuer le nombre de passagers"
                          className="w-16 h-16 text-zinc-900 text-3xl font-bold border border-zinc-300 rounded-full active:bg-zinc-100 disabled:opacity-30 focus:outline-none focus:ring-2 focus:ring-zinc-500"
                        >
                          -
                        </button>
                        <span className="text-3xl font-semibold min-w-16 text-center">{passengersCount}</span>
                        <button
                          type="button"
                          onClick={incrementPassengers}
                          disabled={passengersCount === 8}
                          aria-label="Augmenter le nombre de passagers"
                          className="w-16 h-16 text-zinc-900 text-3xl font-bold border border-zinc-300 rounded-full active:bg-zinc-100 disabled:opacity-30 focus:outline-none focus:ring-2 focus:ring-zinc-500"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <input type="hidden" name="passengers_bis" value={passengersCount} />
                  </Field>

                  {/* Luggages field */}
                  <Field className="flex items-center justify-between px-8 py-6 border border-zinc-300 rounded-2xl">
                    <div className="flex flex-1 items-center gap-6">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-12 text-yellow-300"
                      >
                        <path
                          fillRule="evenodd"
                          d="M7.5 5.25a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v.205c.933.085 1.857.197 2.774.334 1.454.218 2.476 1.483 2.476 2.917v3.033c0 1.211-.734 2.352-1.936 2.752A24.726 24.726 0 0 1 12 15.75c-2.73 0-5.357-.442-7.814-1.259-1.202-.4-1.936-1.541-1.936-2.752V8.706c0-1.434 1.022-2.7 2.476-2.917A48.814 48.814 0 0 1 7.5 5.455V5.25Zm7.5 0v.09a49.488 49.488 0 0 0-6 0v-.09a1.5 1.5 0 0 1 1.5-1.5h3a1.5 1.5 0 0 1 1.5 1.5Zm-3 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z"
                          clipRule="evenodd"
                        />
                        <path d="M3 18.4v-2.796a4.3 4.3 0 0 0 .713.31A26.226 26.226 0 0 0 12 17.25c2.892 0 5.68-.468 8.287-1.335.252-.084.49-.189.713-.311V18.4c0 1.452-1.047 2.728-2.523 2.923-2.12.282-4.282.427-6.477.427a49.19 49.19 0 0 1-6.477-.427C4.047 21.128 3 19.852 3 18.4Z" />
                      </svg>

                      <Label className="form-label flex-1">Bagage(s)</Label>
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={decrementLuggages}
                          disabled={luggagesCount === 0}
                          aria-label="Diminuer le nombre de bagage(s)"
                          className="w-16 h-16 text-zinc-900 text-3xl font-bold border border-zinc-300 rounded-full active:bg-zinc-100 disabled:opacity-30 focus:outline-none focus:ring-2 focus:ring-zinc-500"
                        >
                          -
                        </button>
                        <span className="text-3xl font-semibold min-w-16 text-center">{luggagesCount}</span>
                        <button
                          type="button"
                          onClick={incrementLuggages}
                          disabled={luggagesCount === passengersCount}
                          aria-label="Augmenter le nombre de bagage(s)"
                          className="w-16 h-16 text-zinc-900 text-3xl font-bold border border-zinc-300 rounded-full active:bg-zinc-100 disabled:opacity-30 focus:outline-none focus:ring-2 focus:ring-zinc-500"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <input type="hidden" name="luggages_bis" value={luggagesCount} />
                  </Field>
                </TabPanel>
              </TabPanels>
            </TabGroup>
            <div className="w-full text-center">
              <Button type="submit" className="btn-primary">
                Suivant
              </Button>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
}
