"use client";

import { Field, Input, Label, Radio, RadioGroup, Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import { InformationCircleIcon } from "@heroicons/react/24/outline";
import { BriefcaseIcon, CalendarDaysIcon, ClockIcon, MapPinIcon, UsersIcon } from "@heroicons/react/24/solid";
import { useCallback, useEffect, useMemo, useState } from "react";

import Counter from "@/components/Counter";
import GooglePlacesCombobox from "@/components/GooglePlacesCombobox";
import LocationCombobox from "@/components/LocationCombobox";
import { useTime } from "@/hooks/useTime";
import { allPlaces, type RideStep } from "@/lib/definitions";
import { vehicles } from "@/lib/vehicle-definition";

interface ClassicRideStepCourseProps {
  currentStep: RideStep;
  onValidation?: (isValid: boolean) => void;
}

const DEFAULT_DEPARTURE = "Château Jeanne & The Forest";

export default function ClassicRideStepCourse({ currentStep, onValidation }: Readonly<ClassicRideStepCourseProps>) {
  // Selected tab state
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  // Depart mode state
  const [departMode, setDepartMode] = useState<"terminal" | "custom">("terminal");

  // Comboboxes states
  const [selectedDepart, setSelectedDepart] = useState<string | null>(DEFAULT_DEPARTURE);
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);

  // Date & time state
  const now = useTime();
  const minAllowedDate = useMemo(() => new Date(now.getTime() + 60 * 45 * 1000), [now]);
  const [departureDate, setDepartureDate] = useState<string>(minAllowedDate.toISOString().split("T")[0]);
  const [departureTime, setDepartureTime] = useState<string>(
    minAllowedDate.toLocaleTimeString("fr", {
      hour: "numeric",
      minute: "numeric",
    }),
  );
  const [returnDate, setReturnDate] = useState<string>(departureDate);
  const [returnTime, setReturnTime] = useState<string>(departureTime);

  // Passengers & luggages buttons states
  const [passengersCount, setPassengersCount] = useState<number>(1);
  const [luggagesCount, setLuggagesCount] = useState<number>(0);

  // Get today's date in YYYY-MM-DD format
  const getTodayDate = useCallback(() => new Date().toISOString().split("T")[0], []);

  // Passengers & luggages count functions
  const incrementPassengers = useCallback(() => {
    setPassengersCount((prevPassengersCount) =>
      prevPassengersCount < 7 ? prevPassengersCount + 1 : prevPassengersCount,
    );
  }, []);

  const decrementPassengers = useCallback(() => {
    setPassengersCount((prevPassengersCount) =>
      prevPassengersCount > 1 ? prevPassengersCount - 1 : prevPassengersCount,
    );
  }, []);

  const incrementLuggages = useCallback(() => {
    setLuggagesCount((prevLuggagesCount) =>
      prevLuggagesCount <= passengersCount ? prevLuggagesCount + 1 : prevLuggagesCount,
    );
  }, [passengersCount]);

  const decrementLuggages = useCallback(() => {
    setLuggagesCount((prevLuggagesCount) => (prevLuggagesCount > 0 ? prevLuggagesCount - 1 : prevLuggagesCount));
  }, []);

  const selectedVehicle = useMemo(() => {
    // Automatically select the vehicle based on passenger count
    return vehicles.entries().find(([_, { capacities }]) => passengersCount <= capacities.passenger);
  }, [passengersCount]);

  const heure_prevue = useMemo(() => {
    return departureTime;
    // return `${date.toLocaleDateString("fr")} ${date.toLocaleTimeString()}`;
  }, [departureTime]);

  // Helper to format date + time into DD/MM/YYYY HH:MM
  const formatHeurePrevue = (date: string, time: string) => {
    if (!date || !time) return "";
    const [year, month, day] = date.split("-");
    return `${day}/${month}/${year} ${time}`;
  };

  // Effect to ensure luggages count is not greater than passengers count
  useEffect(() => {
    if (passengersCount < luggagesCount) setLuggagesCount(passengersCount);
  }, [passengersCount, luggagesCount]);

  // Validation of the step
  const validateStep = useCallback(() => {
    const hasDate = departureDate.trim() !== "";
    const hasValidRoute = selectedDepart !== null && selectedDestination !== null;

    if (selectedIndex === 0) {
      const isValid = hasValidRoute && hasDate;
      if (onValidation) onValidation(isValid);
    } else {
      const hasReturnDate = returnDate.trim() !== "";
      const hasValidDates = hasDate && hasReturnDate && new Date(returnDate) > new Date(departureDate);
      const isValid = hasValidRoute && hasValidDates;
      if (onValidation) onValidation(isValid);
    }
  }, [selectedIndex, selectedDepart, selectedDestination, departureDate, returnDate, onValidation]);

  useEffect(() => {
    validateStep();
  }, [validateStep]);

  const isCdgSelected =
    selectedDepart?.toLowerCase().includes("cdg") ||
    selectedDestination?.toLowerCase().includes("cdg") ||
    selectedDepart?.toLowerCase().includes("roissy") ||
    selectedDestination?.toLowerCase().includes("roissy");

  return (
    <div className={currentStep === "course" ? "" : "hidden"}>
      {/* Tabs navigation */}
      <TabGroup selectedIndex={selectedIndex} onChange={setSelectedIndex} className="flex flex-col px-16 pt-16 gap-16">
        <TabList className="flex items-center justify-between px-6 py-4 bg-zinc-50 border border-zinc-300 rounded-3xl">
          <Tab className="outline-0 px-24 py-6 text-3xl font-medium text-zinc-900 data-selected:bg-white data-selected:border border-zinc-500 rounded-3xl">
            Aller simple
          </Tab>
          <Tab className="outline-0 px-24 py-6 text-3xl font-medium text-zinc-900 data-selected:bg-white data-selected:border border-zinc-500 rounded-3xl">
            Aller-retour
          </Tab>
        </TabList>

        {/* Tabs content with Form */}
        <TabPanels>
          {/* One-way ride panel */}
          <TabPanel className="flex flex-col gap-12">
            {/* Depart selection */}
            <Field className="form-field">
              <Label className="form-label">Départ</Label>
              <RadioGroup value={departMode} onChange={setDepartMode} className="flex flex-col gap-4">
                {/* Terminal option */}
                <Radio
                  value="terminal"
                  className="group flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl cursor-pointer data-checked:bg-green-800/20 data-checked:border-[#223d37] data-checked:border-2 hover:bg-zinc-50"
                  onClick={() => setSelectedDepart(DEFAULT_DEPARTURE)}
                >
                  <div className="w-8 h-8 border-2 border-zinc-300 rounded-full flex items-center justify-center group-data-checked:border-[#223d37]">
                    <div className="w-4 h-4 bg-[#35655D] rounded-full opacity-0 group-data-checked:opacity-100"></div>
                  </div>
                  <MapPinIcon className="w-12 text-[#35655D]" />
                  <div className="flex-1">
                    <span className="text-3xl font-medium text-zinc-900">Départ de cette borne</span>
                    <p className="text-2xl text-zinc-500">{DEFAULT_DEPARTURE}</p>
                  </div>
                </Radio>

                {/* Custom option */}
                <Radio
                  value="custom"
                  className="group flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl cursor-pointer data-checked:bg-green-800/20 data-checked:border-[#223d37] data-checked:border-2 hover:bg-zinc-50"
                >
                  <div className="w-8 h-8 border-2 border-zinc-300 rounded-full flex items-center justify-center group-data-checked:border-[#223d37]">
                    <div className="w-4 h-4 bg-[#35655D] rounded-full opacity-0 group-data-checked:opacity-100"></div>
                  </div>
                  <MapPinIcon className="w-12 text-[#35655D]" />
                  <span className="flex-1 text-3xl font-medium text-zinc-900">Autre lieu de départ</span>
                </Radio>
              </RadioGroup>

              {/* Custom location input */}
              {departMode === "custom" ? (
                <div className="mt-4">
                  <GooglePlacesCombobox
                    label="Départ"
                    value={selectedDepart}
                    name="depart"
                    placeholder="Saisissez un point de départ..."
                    onChange={setSelectedDepart}
                  />
                </div>
              ) : null}
            </Field>

            {/* Destination field */}
            <GooglePlacesCombobox
              label="Destination"
              value={selectedDestination}
              name="destination"
              placeholder="Saisissez une destination..."
              onChange={setSelectedDestination}
            />

            {/* CDG terminal info box */}
            {isCdgSelected ? (
              <div className="flex items-start gap-6 px-8 py-6 bg-blue-50 border border-blue-200 rounded-2xl">
                <InformationCircleIcon className="w-12 shrink-0 text-blue-500" />
                <p className="text-2xl text-blue-800">
                  Votre trajet inclut le Terminal 2F de Roissy CDG. Vous pouvez choisir un autre terminal moyennant un
                  supplément de <span className="font-semibold">10 euros</span>, à régler directement auprès du
                  chauffeur.
                </p>
              </div>
            ) : null}

            {/* Date time field */}
            <Field className="form-field">
              <Label className="form-label">Date de départ</Label>
              <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                <CalendarDaysIcon className="w-12 text-[#35655D]" />
                <Input
                  type="date"
                  value={departureDate}
                  min={minAllowedDate.toISOString().split("T")[0]}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="flex-1 text-3xl outline-none"
                />
              </div>
            </Field>

            {/* Time field */}
            <Field className="form-field">
              <Label className="form-label">Heure de départ</Label>
              <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                <ClockIcon className="w-12 text-[#35655D]" />
                <Input
                  type="time"
                  value={departureTime}
                  min={minAllowedDate.toLocaleTimeString("fr", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                  onChange={(e) => setDepartureTime(e.target.value)}
                  className="flex-1 text-3xl outline-none appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                />
              </div>
            </Field>

            {/* Passengers field */}
            <Counter
              value={passengersCount}
              onIncrement={incrementPassengers}
              onDecrement={decrementPassengers}
              min={1}
              max={7}
              icon={<UsersIcon className="w-12 text-[#35655D]" />}
              label="Passager(s)"
              text="Nombre de passager(s)"
              name="nb_pax"
              id="passengersId"
            />

            {/* Luggages field */}
            <Counter
              value={luggagesCount}
              onIncrement={incrementLuggages}
              onDecrement={decrementLuggages}
              min={0}
              max={passengersCount}
              icon={<BriefcaseIcon className="w-12 text-[#35655D]" />}
              label="Bagage(s)"
              text="Nombre de bagage(s)"
              name="luggages"
              id="luggagesId"
            />
          </TabPanel>

          {/* Ride with return panel */}
          <TabPanel className="flex flex-col gap-12">
            {/* Depart selection */}
            <Field className="form-field">
              <Label className="form-label">Départ</Label>
              <RadioGroup value={departMode} onChange={setDepartMode} className="flex flex-col gap-4">
                {/* Terminal option */}
                <Radio
                  value="terminal"
                  className="group flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl cursor-pointer data-checked:bg-green-800/20 data-checked:border-[#223d37] data-checked:border-2 hover:bg-zinc-50"
                  onClick={() => setSelectedDepart(DEFAULT_DEPARTURE)}
                >
                  <div className="w-8 h-8 border-2 border-zinc-300 rounded-full flex items-center justify-center group-data-checked:border-[#223d37]">
                    <div className="w-4 h-4 bg-[#DBAE06] rounded-full opacity-0 group-data-checked:opacity-100"></div>
                  </div>
                  <MapPinIcon className="w-12 text-[#35655D]" />
                  <div className="flex-1">
                    <span className="text-3xl font-medium text-zinc-900">Départ de cette borne</span>
                    <p className="text-2xl text-zinc-500">{DEFAULT_DEPARTURE}</p>
                  </div>
                </Radio>

                {/* Custom option */}
                {/*<Radio
                  value="custom"
                  className="group flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl cursor-pointer data-checked:bg-green-800/20 data-checked:border-[#223d37] data-checked:border-2 hover:bg-zinc-50"
                >
                  <div className="w-8 h-8 border-2 border-zinc-300 rounded-full flex items-center justify-center group-data-checked:border-[#223d37]">
                    <div className="w-4 h-4 bg-[#DBAE06] rounded-full opacity-0 group-data-checked:opacity-100"></div>
                  </div>
                  <MapPinIcon className="w-12 text-[#35655D]" />
                  <span className="flex-1 text-3xl font-medium text-zinc-900">Autre lieu de départ</span>
                </Radio>*/}
              </RadioGroup>

              {/* Custom location input */}
              {departMode === "custom" && (
                <div className="mt-4">
                  <LocationCombobox
                    label=""
                    places={allPlaces}
                    value={departMode === "custom" ? selectedDepart : null}
                    name="custom_depart"
                    placeholder="Saisissez un lieu de départ..."
                    onChange={setSelectedDepart}
                  />
                </div>
              )}
            </Field>

            {/* Destination field */}
            <GooglePlacesCombobox
              label="Destination"
              value={selectedDestination}
              name="destination"
              placeholder="Saisissez une destination..."
              onChange={setSelectedDestination}
            />

            {/* CDG terminal info box */}
            {isCdgSelected && (
              <div className="flex items-start gap-6 px-8 py-6 bg-blue-50 border border-blue-200 rounded-2xl">
                <InformationCircleIcon className="w-12 shrink-0 text-blue-500" />
                <p className="text-2xl text-blue-800">
                  Votre trajet inclut le Terminal 2F de Roissy CDG. Vous pouvez choisir un autre terminal moyennant un
                  supplément de <span className="font-semibold">10 euros</span>, à régler directement auprès du
                  chauffeur.
                </p>
              </div>
            )}

            {/* Date time field */}
            <Field className="form-field">
              <Label className="form-label">Date de départ</Label>
              <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                <CalendarDaysIcon className="w-12 text-[#35655D]" />
                <Input
                  type="date"
                  value={departureDate}
                  min={getTodayDate()}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="flex-1 text-3xl outline-none"
                />
              </div>
            </Field>

            {/* Time field */}
            <Field className="form-field">
              <Label className="form-label">Heure de départ</Label>
              <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                <ClockIcon className="w-12 text-[#35655D]" />
                <Input
                  type="time"
                  value={departureTime}
                  onChange={(e) => setDepartureTime(e.target.value)}
                  className="flex-1 text-3xl outline-none"
                />
              </div>
            </Field>

            {/* Date time return field */}
            <Field className="form-field">
              <Label className="form-label">Date de retour</Label>
              <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                <CalendarDaysIcon className="w-12 text-[#35655D]" />
                <Input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  min={departureDate || getTodayDate()}
                  className="flex-1 text-3xl outline-none"
                />
              </div>
            </Field>

            {/* Return time field */}
            <Field className="form-field">
              <Label className="form-label">Heure de retour</Label>
              <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                <ClockIcon className="w-12 text-[#35655D]" />
                <Input
                  type="time"
                  value={returnTime}
                  onChange={(e) => setReturnTime(e.target.value)}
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
              icon={<UsersIcon className="w-12 text-[#35655D]" />}
              label="Passager(s)"
              text="Nombre de passager(s)"
              name="nb_pax"
              id="passengersId"
            />

            {/* Luggages field */}
            <Counter
              value={luggagesCount}
              onIncrement={incrementLuggages}
              onDecrement={decrementLuggages}
              min={0}
              max={passengersCount}
              icon={<BriefcaseIcon className="w-12 text-[#35655D]" />}
              label="Bagage(s)"
              text="Nombre de bagage(s)"
              name="luggages"
              id="luggagesId"
            />
          </TabPanel>
        </TabPanels>

        {/* Hidden inputs for depart & destination */}
        <input type="hidden" name="depart" value={selectedDepart || ""} />
        <input type="hidden" name="destination" value={selectedDestination || ""} />
        <input type="hidden" name="adresse_pec" value={selectedDepart || ""} />
        <input type="hidden" name="adresse_dep" value={selectedDestination || ""} />
        <input type="hidden" id="selectedVehicle" name="selectedVehicle" value={selectedVehicle?.[0] || ""} />
        <input type="hidden" name="id_typeVh" value={selectedVehicle?.[1].id_typeVh || ""} />
        <input
          type="hidden"
          name="date_time"
          value={departureDate && departureTime ? `${departureDate}T${departureTime}` : ""}
        />
        <input type="hidden" name="heure_prevue" value={formatHeurePrevue(departureDate, departureTime)} />
        {selectedIndex === 1 && (
          <>
            <input
              type="hidden"
              name="date_time_return"
              value={returnDate && returnTime ? `${returnDate}T${returnTime}` : ""}
            />
            <input type="hidden" name="heure_retour" value={formatHeurePrevue(returnDate, returnTime)} />
            <input type="hidden" name="pec_retour" value={selectedDestination || ""} />
            <input type="hidden" name="dep_retour" value={selectedDepart || ""} />
            <input type="hidden" name="id_typeVh_retour" value={selectedVehicle?.[1].id_typeVh || ""} />
          </>
        )}
      </TabGroup>
    </div>
  );
}
