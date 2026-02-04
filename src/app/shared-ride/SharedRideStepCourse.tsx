"use client";

import {
  Combobox,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  Field,
  Input,
  Label,
  Radio,
  RadioGroup,
  Tab,
  TabGroup,
  TabList,
  TabPanel,
  TabPanels,
} from "@headlessui/react";
import { InformationCircleIcon } from "@heroicons/react/24/outline";
import { BriefcaseIcon, CalendarDaysIcon, UsersIcon } from "@heroicons/react/24/solid";
import { MapPin, MinusIcon, PlusIcon } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useTime } from "@/hooks/useTime";
import type { RideStep } from "@/lib/definitions";
import { type Navette, navettes_semaine, navettes_weekend } from "@/lib/navettes";

// Normalize time format: "12h15" -> "12:15", "8:30" -> "08:30"
function normalizeTime(time: string): string {
  // Replace 'h' with ':' for weekend format
  const normalized = time.replace("h", ":");
  // Split and pad hours to ensure HH:MM format
  const [hours, minutes] = normalized.split(":");
  return `${hours.padStart(2, "0")}:${minutes || "00"}`;
}

interface SharedRideStepCourseProps {
  currentStep: RideStep;
  onValidation?: (isValid: boolean) => void;
}

export default function SharedRideStepCourse({ currentStep, onValidation }: Readonly<SharedRideStepCourseProps>) {
  const normalizedDate = useMemo(() => new Date().toISOString().split("T")[0], []);
  const now = useTime();

  const navettes = useMemo(() => {
    const today = now.getDay();

    if (today === 0 || today === 6) {
      return navettes_weekend[today]["Chateau J&F"];
    }
    return navettes_semaine["Chateau J&F"];
  }, [now]);

  const [selectedNavette, setSelectedNavette] = useState<Navette | null>(null);

  // Selected tab state
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  // Date state
  const [departureDate, setDepartureDate] = useState<string>(normalizedDate);
  const [returnDate, setReturnDate] = useState<string>(normalizedDate);

  // Time slots state
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [selectedReturnTimeSlot, setSelectedReturnTimeSlot] = useState<string | null>(null);

  // Passengers & luggages buttons states
  const [passengersCount, setPassengersCount] = useState<number>(1);
  const [luggagesCount, setLuggagesCount] = useState<number>(0);

  // Validation effect
  useEffect(() => {
    if (!onValidation) return;

    const hasNavette = selectedNavette !== null;
    const hasDepartureDate = departureDate.trim() !== "";
    const hasDepartureTime = selectedTimeSlot !== null;

    if (selectedIndex === 0) {
      // Aller simple: navette + date + time
      const isValid = hasNavette && hasDepartureDate && hasDepartureTime;
      onValidation(isValid);
    } else {
      // Aller-retour: navette + departure date/time + return date/time
      const hasReturnDate = returnDate.trim() !== "";
      const hasReturnTime = selectedReturnTimeSlot !== null;
      const isValid = hasNavette && hasDepartureDate && hasDepartureTime && hasReturnDate && hasReturnTime;
      onValidation(isValid);
    }
  }, [
    selectedIndex,
    selectedNavette,
    departureDate,
    selectedTimeSlot,
    returnDate,
    selectedReturnTimeSlot,
    onValidation,
  ]);

  // Callbacks
  const incrementPassengers = useCallback(() => {
    setPassengersCount((prev) => (prev < 7 ? prev + 1 : prev));
  }, []);
  const decrementPassengers = useCallback(() => {
    setPassengersCount((prev) => (prev > 1 ? prev - 1 : prev));
  }, []);

  const incrementLuggages = useCallback(() => {
    setLuggagesCount((prev) => (prev < passengersCount ? prev + 1 : prev));
  }, [passengersCount]);
  const decrementLuggages = useCallback(() => {
    setLuggagesCount((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  const [query, setQuery] = useState("");
  const filteredNavettes = useMemo(() => {
    return navettes.filter((navette) => navette.lieu.toLowerCase().includes(query.toLowerCase()));
  }, [navettes, query]);

  // Exclude Roissy CDG from round-trip options (one-way only)
  const filteredNavettesForReturn = useMemo(() => {
    return filteredNavettes.filter((navette) => !navette.lieu.toLowerCase().includes("roissy cdg"));
  }, [filteredNavettes]);

  const [isOneWay, setIsOneWay] = useState(true);
  const one_way_ride = useCallback(() => setIsOneWay(true), []);
  const round_trip_ride = useCallback(() => setIsOneWay(false), []);

  return (
    <div className={currentStep === "course" ? "" : "hidden"}>
      {/* Tabs navigation */}
      <TabGroup selectedIndex={selectedIndex} onChange={setSelectedIndex} className="flex flex-col px-16 pt-16 gap-16">
        <TabList className="flex items-center justify-between px-6 py-4 bg-zinc-50 border border-zinc-300 rounded-3xl">
          <Tab
            className="px-24 py-6 text-3xl font-medium text-zinc-900 data-selected:bg-white data-selected:border border-zinc-500 rounded-3xl"
            onClick={one_way_ride}
          >
            Aller simple
          </Tab>
          <Tab
            className="px-24 py-6 text-3xl font-medium text-zinc-900 data-selected:bg-white data-selected:border border-zinc-500 rounded-3xl"
            onClick={round_trip_ride}
          >
            Aller-retour
          </Tab>
        </TabList>

        {/* Tabs content with Form */}
        <TabPanels>
          {/* One-way ride panel */}
          <TabPanel className="space-y-6">
            {/* DÉPART */}
            <Field className="grid gap-4" disabled>
              <Label className="form-label">Départ</Label>
              <div className="flex w-full items-center gap-6 px-8 py-6 rounded-2xl border border-zinc-300 opacity-50">
                <MapPin className="size-10 text-[#DBAE06]" />
                <Input defaultValue={"Château Jeanne and The Forest"} className="w-full text-2xl" />
              </div>
            </Field>

            {/* ARRIVÉE */}
            <Field className="grid gap-4">
              <Label className="form-label">Arrivée</Label>
              <Combobox immediate value={selectedNavette} onChange={setSelectedNavette} onClose={() => {}}>
                {/* Input Box */}
                <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                  <MapPin className="size-10 text-[#DBAE06]" />
                  <ComboboxInput
                    className="flex-1 text-3xl outline-none"
                    displayValue={(navette: Navette) => navette?.lieu}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>

                {/* Dropdown Menu */}
                <ComboboxOptions
                  anchor="bottom"
                  transition
                  className="z-10 w-(--input-width) overflow-auto text-3xl text-zinc-900 bg-white border border-zinc-300 rounded-2xl shadow-lg empty:invisible"
                >
                  {filteredNavettes.map((navette) => {
                    return (
                      <ComboboxOption
                        key={navette.lieu}
                        value={navette}
                        className="relative px-8 py-4 text-zinc-700 data-focus:bg-zinc-100"
                      >
                        {navette.lieu}
                      </ComboboxOption>
                    );
                  })}
                </ComboboxOptions>
              </Combobox>
            </Field>

            {/* CDG terminal info box */}
            {selectedNavette?.lieu.toLowerCase().includes("roissy cdg") && (
              <div className="flex items-start gap-6 px-8 py-6 bg-blue-50 border border-blue-200 rounded-2xl">
                <InformationCircleIcon className="size-12 shrink-0 text-blue-500" />
                <p className="text-2xl text-blue-800">
                  Votre trajet inclut le Terminal 2F de Roissy CDG. Vous pouvez choisir un autre terminal moyennant un
                  supplément de <span className="font-semibold">10 euros</span> , à régler directement auprès du
                  chauffeur. (pas sûr du texte)
                </p>
              </div>
            )}

            {/* DATE */}
            <Field className="grid gap-4">
              <Label className="form-label">Date de départ</Label>
              <div className="flex px-8 py-6 gap-6 rounded-2xl border border-zinc-300">
                <CalendarDaysIcon className="size-10 text-[#DBAE06]" />
                <Input
                  type="date"
                  value={departureDate}
                  min={normalizedDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="w-full text-3xl"
                />
              </div>
            </Field>

            {/* HEURES */}
            {selectedNavette ? (
              <Field className="grid gap-4">
                <Label className="form-label">Heure de départ</Label>

                <RadioGroup value={selectedTimeSlot} onChange={setSelectedTimeSlot} className="flex flex-wrap gap-4">
                  {/* @ts-expect-error */}
                  {selectedNavette.departs.map((depart: string) => {
                    return (
                      <Radio
                        key={depart}
                        value={depart}
                        className="px-6 py-4 border border-zinc-300 rounded-2xl data-checked:bg-yellow-50 data-checked:border-[#DBAE06] data-checked:border-2"
                      >
                        <span className="text-3xl font-medium text-zinc-900">{depart}</span>
                      </Radio>
                    );
                  })}
                </RadioGroup>
              </Field>
            ) : null}

            {/* PASSAGERS */}
            {/* 🚧 Unsatisfying construction */}
            <Field className="grid gap-6" disabled>
              <Label className="form-label">Passager(s)</Label>

              <div className="flex w-full justify-between px-8 py-6 rounded-2xl border border-zinc-300">
                <div className="flex items-center gap-6">
                  <UsersIcon className="size-10 text-[#DBAE06]" /> Nombre de passager(s)
                </div>

                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={decrementPassengers}
                    className="flex justify-center items-center size-14 rounded-full border border-zinc-300"
                  >
                    <MinusIcon className="size-4" />
                  </button>

                  <Input type="text" value={passengersCount} className="size-10 text-center" />

                  <button
                    type="button"
                    onClick={incrementPassengers}
                    className="flex justify-center items-center size-14 rounded-full border border-zinc-300"
                  >
                    <PlusIcon className="size-4" />
                  </button>
                </div>
              </div>
            </Field>

            {/* BAGAGES */}
            {/* 🚧 Unsatisfying construction */}
            <Field className="grid gap-6" disabled>
              <Label className="form-label">Bagage(s)</Label>

              <div className="flex w-full justify-between px-8 py-6 rounded-2xl border border-zinc-300">
                <div className="flex items-center gap-6">
                  <BriefcaseIcon className="size-10 text-[#DBAE06]" /> Nombre de bagage(s)
                </div>

                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={decrementLuggages}
                    className="flex justify-center items-center size-14 rounded-full border border-zinc-300"
                  >
                    <MinusIcon className="size-4" />
                  </button>

                  <Input type="text" value={luggagesCount} className="size-10 text-center" />

                  <button
                    type="button"
                    onClick={incrementLuggages}
                    className="flex justify-center items-center size-14 rounded-full border border-zinc-300"
                  >
                    <PlusIcon className="size-4" />
                  </button>
                </div>
              </div>
            </Field>
          </TabPanel>

          {/* Ride with return panel */}
          <TabPanel className="space-y-6">
            {/* DÉPART */}
            <Field className="grid gap-4" disabled>
              <Label className="form-label">Départ</Label>
              <div className="flex w-full items-center gap-6 px-8 py-6 rounded-2xl border border-zinc-300 opacity-50">
                <MapPin className="size-10 text-[#DBAE06]" />
                <Input defaultValue={"Château Jeanne and The Forest"} className="w-full text-2xl" />
              </div>
            </Field>

            {/* ARRIVÉE */}
            <Field className="grid gap-4">
              <Label className="form-label">Arrivée</Label>
              <Combobox immediate value={selectedNavette} onChange={setSelectedNavette} onClose={() => {}}>
                <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                  <MapPin className="size-10 text-[#DBAE06]" />
                  <ComboboxInput
                    className="flex-1 text-3xl outline-none"
                    displayValue={(navette: Navette) => navette?.lieu}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>

                <ComboboxOptions
                  anchor="bottom"
                  transition
                  className="z-10 w-(--input-width) overflow-auto text-3xl text-zinc-900 bg-white border border-zinc-300 rounded-2xl shadow-lg empty:invisible"
                >
                  {filteredNavettesForReturn.map((navette) => (
                    <ComboboxOption
                      key={navette.lieu}
                      value={navette}
                      className="relative px-8 py-4 text-zinc-700 data-focus:bg-zinc-100"
                    >
                      {navette.lieu}
                    </ComboboxOption>
                  ))}
                </ComboboxOptions>
              </Combobox>
            </Field>

            {/* DATE ALLER */}
            <Field className="grid gap-4">
              <Label className="form-label">Date de départ</Label>
              <div className="flex px-8 py-6 gap-6 rounded-2xl border border-zinc-300">
                <CalendarDaysIcon className="size-10 text-[#DBAE06]" />
                <Input
                  type="date"
                  value={departureDate}
                  min={normalizedDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="w-full text-3xl"
                />
              </div>
            </Field>

            {/* HEURES ALLER */}
            {selectedNavette ? (
              <Field className="grid gap-4">
                <Label className="form-label">Heure de départ</Label>

                <RadioGroup value={selectedTimeSlot} onChange={setSelectedTimeSlot} className="flex flex-wrap gap-4">
                  {/* @ts-expect-error */}
                  {selectedNavette.departs.map((depart: string) => (
                    <Radio
                      key={depart}
                      value={depart}
                      className="px-6 py-4 border border-zinc-300 rounded-2xl data-checked:bg-yellow-50 data-checked:border-[#DBAE06] data-checked:border-2"
                    >
                      <span className="text-3xl font-medium text-zinc-900">{depart}</span>
                    </Radio>
                  ))}
                </RadioGroup>
              </Field>
            ) : null}

            {/* DATE RETOUR */}
            <Field className="grid gap-4">
              <Label className="form-label">Date de retour</Label>
              <div className="flex px-8 py-6 gap-6 rounded-2xl border border-zinc-300">
                <CalendarDaysIcon className="size-10 text-[#DBAE06]" />
                <Input
                  type="date"
                  value={returnDate}
                  min={departureDate || normalizedDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full text-3xl"
                />
              </div>
            </Field>

            {/* HEURES RETOUR */}
            {selectedNavette ? (
              <Field className="grid gap-4">
                <Label className="form-label">Heure de retour</Label>

                <RadioGroup
                  value={selectedReturnTimeSlot}
                  onChange={setSelectedReturnTimeSlot}
                  className="flex flex-wrap gap-4"
                >
                  {/* @ts-expect-error */}
                  {selectedNavette.retours.map((retour: string) => (
                    <Radio
                      key={retour}
                      value={retour}
                      className="px-6 py-4 border border-zinc-300 rounded-2xl data-checked:bg-yellow-50 data-checked:border-[#DBAE06] data-checked:border-2"
                    >
                      <span className="text-3xl font-medium text-zinc-900">{retour}</span>
                    </Radio>
                  ))}
                </RadioGroup>
              </Field>
            ) : null}

            {/* PASSAGERS */}
            <Field className="grid gap-6" disabled>
              <Label className="form-label">Passager(s)</Label>

              <div className="flex w-full justify-between px-8 py-6 rounded-2xl border border-zinc-300">
                <div className="flex items-center gap-6">
                  <UsersIcon className="size-10 text-[#DBAE06]" /> Nombre de passager(s)
                </div>

                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={decrementPassengers}
                    className="flex justify-center items-center size-14 rounded-full border border-zinc-300"
                  >
                    <MinusIcon className="size-4" />
                  </button>

                  <Input type="text" value={passengersCount} className="size-10 text-center" />

                  <button
                    type="button"
                    onClick={incrementPassengers}
                    className="flex justify-center items-center size-14 rounded-full border border-zinc-300"
                  >
                    <PlusIcon className="size-4" />
                  </button>
                </div>
              </div>
            </Field>

            {/* BAGAGES */}
            <Field className="grid gap-6" disabled>
              <Label className="form-label">Bagage(s)</Label>

              <div className="flex w-full justify-between px-8 py-6 rounded-2xl border border-zinc-300">
                <div className="flex items-center gap-6">
                  <BriefcaseIcon className="size-10 text-[#DBAE06]" /> Nombre de bagage(s)
                </div>

                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={decrementLuggages}
                    className="flex justify-center items-center size-14 rounded-full border border-zinc-300"
                  >
                    <MinusIcon className="size-4" />
                  </button>

                  <Input type="text" value={luggagesCount} className="size-10 text-center" />

                  <button
                    type="button"
                    onClick={incrementLuggages}
                    className="flex justify-center items-center size-14 rounded-full border border-zinc-300"
                  >
                    <PlusIcon className="size-4" />
                  </button>
                </div>
              </div>
            </Field>
          </TabPanel>
        </TabPanels>

        {/* Hidden inputs for form data */}
        <input type="hidden" name="depart" value="Château Jeanne and The Forest" />
        <input type="hidden" name="destination" value={selectedNavette?.lieu || ""} />
        <input
          type="hidden"
          name="date_time"
          value={departureDate && selectedTimeSlot ? `${departureDate}T${normalizeTime(selectedTimeSlot)}` : ""}
        />
        <input
          type="hidden"
          name="date_time_return"
          value={
            selectedIndex === 1 && returnDate && selectedReturnTimeSlot
              ? `${returnDate}T${normalizeTime(selectedReturnTimeSlot)}`
              : ""
          }
        />
        <input type="hidden" name="id_produit" value={selectedNavette?.id || 0} />
        <input type="hidden" name="id_typeVh" value={1071} />
        <input type="hidden" name="heure_prevue" value={selectedTimeSlot ? normalizeTime(selectedTimeSlot) : ""} />
        <input type="hidden" id="passengersId" name="passengers" value={passengersCount} />
        <input type="hidden" id="luggagesId" name="luggages" value={luggagesCount} />
        <input type="hidden" id="oneWayRide" name="oneWayRide" value={isOneWay ? "true" : "false"} />
      </TabGroup>
    </div>
  );
}
