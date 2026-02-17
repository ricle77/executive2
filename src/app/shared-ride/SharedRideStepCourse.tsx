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
import {
  BriefcaseIcon,
  CalendarDaysIcon,
  UsersIcon,
} from "@heroicons/react/24/solid";
import { MapPin, MinusIcon, PlusIcon } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

import { useTime } from "@/hooks/useTime";
import type { RideStep } from "@/lib/definitions";
import { type Navette, navettes } from "@/lib/navettes";
import { vehicles } from "@/lib/vehicle-definition";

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

export default function SharedRideStepCourse({
  currentStep,
  onValidation,
}: Readonly<SharedRideStepCourseProps>) {
  const now = useTime();
  const minAllowedDate = useMemo(
    () => new Date(now.getTime() + 3600 * 2 * 1000),
    [now],
  );

  /* ------------------------------ Ride Type ------------------------------- */

  const [isOneWay, setIsOneWay] = useState<boolean>(true);
  const oneWayRide = useCallback(() => setIsOneWay(true), []);
  const roundTripRide = useCallback(() => setIsOneWay(false), []);

  /* --------------------------- Dates and Times ---------------------------- */

  const [departDate, setDepartDate] = useState<string>(
    now.toISOString().split("T")[0],
  );
  const [departTime, setDepartTime] = useState<string | null>(null);

  const [returnDate, setReturnDate] = useState<string>(
    now.toISOString().split("T")[0],
  );
  const [returnTime, setReturnTime] = useState<string | null>(null);

  const isWeekend = (dateStr: string) => {
    const day = new Date(dateStr).getDay();
    return day === 0 || day === 6;
  };

  const handleDepartDateChange = useCallback((value: string) => {
    if (isWeekend(value)) return;
    setDepartDate(value);
  }, []);

  const handleReturnDateChange = useCallback((value: string) => {
    if (isWeekend(value)) return;
    setReturnDate(value);
  }, []);

  const [origin, setOrigin] = useState<string>("Château Jeanne & The Forest");
  const [destination, setDestination] = useState<string>("");

  /* ----------------------- Passengers and luggages ------------------------ */

  // Number of passengers
  const [passengersCount, setPassengersCount] = useState<number>(1);
  const incrementPassengers = useCallback(() => {
    setPassengersCount((prev) => (prev < 7 ? prev + 1 : prev));
  }, []);
  const decrementPassengers = useCallback(() => {
    setPassengersCount((prev) => (prev > 1 ? prev - 1 : prev));
  }, []);

  const [luggagesCount, setLuggagesCount] = useState<number>(0);
  const incrementLuggages = useCallback(() => {
    setLuggagesCount((prev) => (prev < passengersCount ? prev + 1 : prev));
  }, [passengersCount]);
  const decrementLuggages = useCallback(() => {
    setLuggagesCount((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  // Automatically get the vehicle ID based on the number of passengers
  const id_typeVh = useMemo(() => {
    return vehicles
      .values()
      .find((definition) => definition.capacities.passenger >= passengersCount)
      ?.id_typeVh;
  }, [passengersCount]);

  /* ----------------------- Passengers and luggages ------------------------ */

  const availableNavettes = useMemo(() => {
    return (
      // @ts-expect-error origin is a valid key
      navettes.get(new Date(departDate).getDay())![origin] as Navette[]
    ).map((navette) => {
      const departs =
        departDate === minAllowedDate.toISOString().split("T")[0]
          ? navette.departs.filter(
              (t) => new Date(`${departDate}T${t}`) > minAllowedDate,
            )
          : [...navette.departs];

      const retours =
        returnDate === departDate && departTime
          ? navette.retours.filter(
              (t) =>
                new Date(`${departDate}T${t}`) >
                new Date(`${departDate}T${departTime}`),
            )
          : [...navette.retours];

      return { ...navette, departs, retours };
    });
  }, [origin, minAllowedDate, departDate, departTime, returnDate]);

  // Navette search value
  const [query, setQuery] = useState("");

  const [selectedNavette, setSelectedNavette] = useState<Navette | null>(null);

  // Exclude Roissy CDG from round-trip options (one-way only)
  const filteredNavettesForReturn = useMemo(() => {
    return availableNavettes.filter(
      (navette) => !navette.lieu.toLowerCase().includes("roissy cdg"),
    );
  }, [availableNavettes]);

  // Keep selectedNavette in sync with recalculated availableNavettes (e.g. when date changes)
  useEffect(() => {
    if (!selectedNavette) return;

    const updated = availableNavettes.find(
      (n) => n.lieu === selectedNavette.lieu,
    );
    if (!updated) return;

    // Update the selected navette with recalculated time slots
    setSelectedNavette(updated);

    // Reset departTime if it's no longer available
    if (departTime && !updated.departs.includes(departTime)) {
      setDepartTime(null);
    }

    // Reset returnTime if it's no longer available
    if (returnTime && !updated.retours.includes(returnTime)) {
      setReturnTime(null);
    }
  }, [availableNavettes]);

  // Validation effect
  useEffect(() => {
    if (!onValidation) return;

    const hasNavette = selectedNavette !== null;
    const hasDepartureDate = departDate.trim() !== "";
    const hasDepartureTime = departTime !== null;

    if (isOneWay === true) {
      // Aller simple: navette + date + time
      const isValid = hasNavette && hasDepartureDate && hasDepartureTime;
      onValidation(isValid);
    } else {
      // Aller-retour: navette + departure date/time + return date/time
      const hasReturnDate = returnDate.trim() !== "";
      const hasReturnTime = returnTime !== null;
      const isValid =
        hasNavette &&
        hasDepartureDate &&
        hasDepartureTime &&
        hasReturnDate &&
        hasReturnTime;
      onValidation(isValid);
    }
  }, [
    selectedNavette,
    isOneWay,
    departDate,
    departTime,
    returnDate,
    returnTime,
    onValidation,
  ]);

  // return;
  return (
    <div className={currentStep === "course" ? "" : "hidden"}>
      {/* Tabs navigation */}
      <TabGroup className="flex flex-col px-16 pt-16 gap-16">
        <TabList className="flex items-center justify-between px-6 py-4 bg-zinc-50 border border-zinc-300 rounded-3xl">
          <Tab
            className="outline-0 px-24 py-6 text-3xl font-medium text-zinc-900 data-selected:bg-white data-selected:border data-selected:border-zinc-500 rounded-3xl"
            onClick={oneWayRide}
          >
            Aller simple
          </Tab>
          <Tab
            className="outline-0 px-24 py-6 text-3xl font-medium text-zinc-900 data-selected:bg-white data-selected:border data-selected:border-zinc-500 rounded-3xl"
            onClick={roundTripRide}
          >
            Aller-retour
          </Tab>
        </TabList>

        {/* Tabs content with Form */}
        <TabPanels>
          {/* One-way ride panel */}
          <TabPanel className="space-y-6">
            {/* DÉPART */}
            <Field className="grid gap-4">
              <Label className="form-label">Départ</Label>
              <RadioGroup
                value={origin}
                onChange={setOrigin}
                className="space-y-6"
              >
                <Radio
                  value="Château Jeanne & The Forest"
                  className="group flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl cursor-pointer data-checked:bg-yellow-50 data-checked:border-[#DBAE06] data-checked:border-2  hover:bg-zinc-50"
                >
                  <MapPin className="size-10 text-[#DBAE06]" />
                  <p className="w-full text-2xl">Château Jeanne &amp; The Forest</p>
                </Radio>
                <Radio
                  value="Gare de Chantilly"
                  className="group flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl cursor-pointer data-checked:bg-yellow-50 data-checked:border-[#DBAE06] data-checked:border-2 hover:bg-zinc-50"
                >
                  <MapPin className="size-10 text-[#DBAE06]" />
                  <p className="w-full text-2xl">Gare de Chantilly</p>
                </Radio>
              </RadioGroup>
            </Field>

            {/* ARRIVÉE */}
            <Field className="grid gap-4">
              <Label className="form-label">Arrivée</Label>
              <Combobox
                immediate
                value={selectedNavette}
                onChange={setSelectedNavette}
                onClose={() => {}}
              >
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
                  {availableNavettes.map((navette) => {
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
            {selectedNavette?.lieu.toLowerCase().includes("roissy cdg") ? (
              <div className="flex items-start gap-6 px-8 py-6 bg-blue-50 border border-blue-200 rounded-2xl">
                <InformationCircleIcon className="size-12 shrink-0 text-blue-500" />
                <p className="text-2xl text-blue-800">
                  Votre trajet inclut le Terminal 2F de Roissy CDG. Vous pouvez
                  choisir un autre terminal moyennant un supplément de{" "}
                  <span className="font-semibold">10 euros</span> , à régler
                  directement auprès du chauffeur.
                </p>
              </div>
            ) : null}

            {/* DATE */}
            <Field className="grid gap-4">
              <Label className="form-label">Date de départ</Label>
              <div className="flex px-8 py-6 gap-6 rounded-2xl border border-zinc-300">
                <CalendarDaysIcon className="size-10 text-[#DBAE06]" />
                <Input
                  type="date"
                  value={departDate}
                  min={minAllowedDate.toISOString().split("T")[0]}
                  onChange={(e) => handleDepartDateChange(e.target.value)}
                  className="w-full text-3xl"
                />
              </div>
            </Field>

            {/* HEURES */}
            {selectedNavette ? (
              <Field className="grid gap-4">
                <Label className="form-label">Heure de départ</Label>

                <RadioGroup
                  value={departTime}
                  onChange={setDepartTime}
                  className="flex flex-wrap gap-4"
                >
                  {selectedNavette.departs.map((depart: string) => {
                    return (
                      <Radio
                        key={depart}
                        value={depart}
                        className="px-6 py-4 border border-zinc-300 rounded-2xl data-checked:bg-yellow-50 data-checked:border-[#DBAE06] data-checked:border-2"
                      >
                        <span className="text-3xl font-medium text-zinc-900">
                          {depart}
                        </span>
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
                  <UsersIcon className="size-10 text-[#DBAE06]" /> Nombre de
                  passager(s)
                </div>

                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={decrementPassengers}
                    className="flex justify-center items-center size-14 rounded-full border border-zinc-300"
                  >
                    <MinusIcon className="size-4" />
                  </button>

                  <Input
                    type="text"
                    value={passengersCount}
                    className="size-10 text-center"
                  />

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
                  <BriefcaseIcon className="size-10 text-[#DBAE06]" /> Nombre de
                  bagage(s)
                </div>

                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={decrementLuggages}
                    className="flex justify-center items-center size-14 rounded-full border border-zinc-300"
                  >
                    <MinusIcon className="size-4" />
                  </button>

                  <Input
                    type="text"
                    value={luggagesCount}
                    className="size-10 text-center"
                  />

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
              <RadioGroup
                value={origin}
                onChange={setOrigin}
                className="space-y-6"
              >
                <Radio
                  value="Château Jeanne & The Forest"
                  className="group flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl cursor-pointer data-checked:bg-yellow-50 data-checked:border-[#DBAE06] data-checked:border-2 hover:bg-zinc-50"
                >
                  <MapPin className="size-10 text-[#DBAE06]" />
                  <p className="w-full text-2xl">Château Jeanne &amp; The Forest</p>
                </Radio>
                <Radio
                  value="Gare de Chantilly"
                  className="group flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl cursor-pointer data-checked:bg-yellow-50 data-checked:border-[#DBAE06] data-checked:border-2 hover:bg-zinc-50"
                >
                  <MapPin className="size-10 text-[#DBAE06]" />
                  <p className="w-full text-2xl">Gare de Chantilly</p>
                </Radio>
              </RadioGroup>
            </Field>

            {/* ARRIVÉE */}
            <Field className="grid gap-4">
              <Label className="form-label">Arrivée</Label>
              <Combobox
                immediate
                value={selectedNavette}
                onChange={setSelectedNavette}
                onClose={() => {}}
              >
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
                  value={departDate}
                  min={minAllowedDate.toISOString().split("T")[0]}
                  onChange={(e) => handleDepartDateChange(e.target.value)}
                  className="w-full text-3xl"
                />
              </div>
            </Field>

            {/* HEURES ALLER */}
            {selectedNavette ? (
              <Field className="grid gap-4">
                <Label className="form-label">Heure de départ</Label>

                <RadioGroup
                  value={departTime}
                  onChange={setDepartTime}
                  className="flex flex-wrap gap-4"
                >
                  {selectedNavette.departs.map((depart: string) => (
                    <Radio
                      key={depart}
                      value={depart}
                      className="px-6 py-4 border border-zinc-300 rounded-2xl data-checked:bg-yellow-50 data-checked:border-[#DBAE06] data-checked:border-2"
                    >
                      <span className="text-3xl font-medium text-zinc-900">
                        {depart}
                      </span>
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
                  min={departDate || minAllowedDate.toISOString().split("T")[0]}
                  onChange={(e) => handleReturnDateChange(e.target.value)}
                  className="w-full text-3xl"
                />
              </div>
            </Field>

            {/* HEURES RETOUR */}
            {selectedNavette ? (
              <Field className="grid gap-4">
                <Label className="form-label">Heure de retour</Label>

                <RadioGroup
                  value={returnTime}
                  onChange={setReturnTime}
                  className="flex flex-wrap gap-4"
                >
                  {selectedNavette.retours.map((retour: string) => (
                    <Radio
                      key={retour}
                      value={retour}
                      className="px-6 py-4 border border-zinc-300 rounded-2xl data-checked:bg-yellow-50 data-checked:border-[#DBAE06] data-checked:border-2"
                    >
                      <span className="text-3xl font-medium text-zinc-900">
                        {retour}
                      </span>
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
                  <UsersIcon className="size-10 text-[#DBAE06]" /> Nombre de
                  passager(s)
                </div>

                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={decrementPassengers}
                    className="flex justify-center items-center size-14 rounded-full border border-zinc-300"
                  >
                    <MinusIcon className="size-4" />
                  </button>

                  <Input
                    type="text"
                    value={passengersCount}
                    className="size-10 text-center"
                  />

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
                  <BriefcaseIcon className="size-10 text-[#DBAE06]" /> Nombre de
                  bagage(s)
                </div>

                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={decrementLuggages}
                    className="flex justify-center items-center size-14 rounded-full border border-zinc-300"
                  >
                    <MinusIcon className="size-4" />
                  </button>

                  <Input
                    type="text"
                    value={luggagesCount}
                    className="size-10 text-center"
                  />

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
        <input
          type="hidden"
          name="isOneWay"
          value={isOneWay ? "true" : "false"}
        />
        <input type="hidden" name="adresse_pec" value={origin} />
        <input
          type="hidden"
          name="adresse_dep"
          value={selectedNavette?.lieu || ""}
        />
        <input type="hidden" name="depart" value={origin} />
        <input
          type="hidden"
          name="destination"
          value={selectedNavette?.lieu || ""}
        />
        <input
          type="hidden"
          name="heure_prevue"
          value={`${new Date(departDate).toLocaleDateString("fr")} ${departTime ? normalizeTime(departTime) : ""}`}
        />
        <input
          type="hidden"
          name="date_time"
          value={
            departDate && departTime
              ? `${departDate}T${normalizeTime(departTime)}`
              : ""
          }
        />
        {!isOneWay && returnDate && returnTime && (
          <>
            <input
              type="hidden"
              name="date_time_return"
              value={`${returnDate}T${normalizeTime(returnTime)}`}
            />
            <input
              type="hidden"
              name="heure_retour"
              value={`${new Date(returnDate).toLocaleDateString("fr")} ${normalizeTime(returnTime)}`}
            />
            <input
              type="hidden"
              name="pec_retour"
              value={selectedNavette?.lieu || ""}
            />
            <input type="hidden" name="dep_retour" value={origin} />
            <input type="hidden" name="id_typeVh_retour" value={id_typeVh} />
            <input
              type="hidden"
              name="id_produit_retour"
              value={selectedNavette?.id_produit || 0}
            />
          </>
        )}
        <input
          type="hidden"
          name="id_produit"
          value={selectedNavette?.id_produit || 0}
        />
        <input type="hidden" name="id_typeVh" value={id_typeVh} />
        <input type="hidden" name="nb_pax" value={passengersCount} />
        <input type="hidden" name="luggages" value={luggagesCount} />
      </TabGroup>
    </div>
  );
}
