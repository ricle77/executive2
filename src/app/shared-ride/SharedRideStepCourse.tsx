"use client";

import { Field, Input, Label, Radio, RadioGroup, Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import { BriefcaseIcon, CalendarDaysIcon, InformationCircleIcon, UsersIcon } from "@heroicons/react/24/solid";
import { useCallback, useEffect, useRef, useState } from "react";

import Counter from "@/components/Counter";
import LocationCombobox from "@/components/LocationCombobox";
import { type RideStep, SHARED_RIDE_TIME_SLOTS } from "@/lib/definitions";
import type { Product } from "./SharedRideClient";
import TripDirectionSelector from "./TripDirectionSelector";

interface SharedRideStepCourseProps {
  currentStep: RideStep;
  onValidation?: (isValid: boolean) => void;
  groupedProducts: Partial<Record<string, Product[]>>;
}

export default function SharedRideStepCourse({
  currentStep,
  onValidation,
  groupedProducts,
}: Readonly<SharedRideStepCourseProps>) {
  // Selected tab state
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  // Comboboxes states
  const [selectedDepart, setSelectedDepart] = useState<string | null>(null);
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);
  const [selectedDirection, setSelectedDirection] = useState<string | null>("hotel-to-station");

  // Departure and destinations extracted from grouped products
  const departureLocations = Object.keys(groupedProducts);
  const destinationLocations = groupedProducts[selectedDepart || departureLocations[0]] || [];
  const destinationNames = destinationLocations.map((dest) => dest.arrivee);

  // Dates refs and time slots state
  const dateTimeRef = useRef<HTMLInputElement>(null);
  const dateTimeReturnRef = useRef<HTMLInputElement>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);

  // Passengers & luggages buttons states
  const [passengersCount, setPassengersCount] = useState<number>(1);
  const [luggagesCount, setLuggagesCount] = useState<number>(0);

  // Route info based on selected options
  const getRouteInfo = useCallback(() => {
    if (selectedIndex === 0) {
      // One-way ride
      return {
        depart: selectedDepart,
        destination: selectedDestination,
      };
    } else {
      // Ride with return
      if (selectedDirection === "hotel-to-station") {
        return {
          depart: selectedDepart,
          destination: "Gare de Chantilly",
        };
      } else if (selectedDirection === "station-to-hotel") {
        return {
          depart: "Gare de Chantilly",
          destination: selectedDepart,
        };
      }
    }
    return { depart: null, destination: null };
  }, [selectedIndex, selectedDepart, selectedDestination, selectedDirection]);

  // Function to get the product ID based on selected route
  const getProductId = useCallback(() => {
    // One-way rides only
    if (selectedIndex === 0 && selectedDepart && selectedDestination) {
      const productsForDeparture = groupedProducts[selectedDepart] || [];
      const matchingProduct = productsForDeparture.find((product) => product.arrivee === selectedDestination);
      console.log("Product ID :", matchingProduct?.id_produit);
      return matchingProduct?.id_produit || null;
    }

    // Round-trips will be handled later
    return null;
  }, [selectedIndex, selectedDepart, selectedDestination, groupedProducts]);

  // Function to format date and time for API
  const getFormattedDateTime = useCallback(() => {
    const dateValue = dateTimeRef.current?.value; // Ex: "2025-01-15"
    const timeValue = selectedTimeSlot; // Ex: "14:00"

    if (!dateValue || !timeValue) return "";

    // Transform "2025-01-15" to "15/01/2025"
    const [year, month, day] = dateValue.split("-");
    const formattedDate = `${day}/${month}/${year}`;

    // Combine with time
    return `${formattedDate} ${timeValue}`; // "15/01/2025 14:00"
  }, [selectedTimeSlot]);

  // Get today's date in YYYY-MM-DD format
  const getTodayDate = useCallback(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  }, []);

  // Passengers & luggages count functions
  const incrementPassengers = useCallback(() => {
    setPassengersCount((prevPassengersCount) =>
      prevPassengersCount < 8 ? prevPassengersCount + 1 : prevPassengersCount,
    );
  }, []);

  const decrementPassengers = useCallback(() => {
    setPassengersCount((prevPassengersCount) =>
      prevPassengersCount > 1 ? prevPassengersCount - 1 : prevPassengersCount,
    );
  }, []);

  const incrementLuggages = useCallback(() => {
    setLuggagesCount(
      (prevLuggagesCount) => (prevLuggagesCount <= passengersCount ? prevLuggagesCount + 1 : prevLuggagesCount), // ⚠️ À voir pour les bagages bonus
    );
  }, [passengersCount]);

  const decrementLuggages = useCallback(() => {
    setLuggagesCount((prevLuggagesCount) => (prevLuggagesCount > 0 ? prevLuggagesCount - 1 : prevLuggagesCount));
  }, []);

  // Effect to ensure luggages count is not greater than passengers count
  // Also, set today's date as default if no date is selected
  useEffect(() => {
    if (passengersCount < luggagesCount) setLuggagesCount(passengersCount);

    if (dateTimeRef.current && !dateTimeRef.current.value) {
      dateTimeRef.current.value = getTodayDate();
    }
  }, [passengersCount, luggagesCount, getTodayDate]);

  // Validation of the step
  const validateStep = useCallback(() => {
    const dateValue = dateTimeRef.current?.value || "";
    const hasDate = dateValue.trim() !== "";
    const hasTimeSlot = selectedTimeSlot !== null;
    const { depart, destination } = getRouteInfo();
    const hasValidRoute = depart !== null && destination !== null;

    if (selectedIndex === 0) {
      const isValid = hasValidRoute && hasDate && hasTimeSlot;
      if (onValidation) onValidation(isValid);
    } else {
      const dateReturnValue = dateTimeReturnRef.current?.value || "";
      const hasReturnDate = dateReturnValue.trim() !== "";
      const hasValidDates = hasDate && hasReturnDate && new Date(dateReturnValue) > new Date(dateValue);
      const isValid = hasValidRoute && hasValidDates && hasTimeSlot && selectedDirection !== null;
      if (onValidation) onValidation(isValid);
    }
  }, [selectedIndex, selectedTimeSlot, getRouteInfo, selectedDirection, onValidation]);

  useEffect(() => {
    validateStep();
  }, [validateStep]);

  return (
    <div className={currentStep === "course" ? "" : "hidden"}>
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
            <LocationCombobox
              label="Départ"
              places={departureLocations}
              value={selectedDepart}
              name="depart"
              placeholder="Rechercher un point de départ..."
              onChange={setSelectedDepart}
            />

            {/* Destination field */}
            <LocationCombobox
              label="Destination"
              places={destinationNames}
              value={selectedDestination}
              name="destination"
              placeholder="Rechercher une destination..."
              onChange={setSelectedDestination}
            />

            {selectedDestination === "Aéroport CDG - Terminal 2F" && (
              <div className="flex items-center px-8 py-6 gap-8 bg-zinc-50 rounded-2xl border border-zinc-300">
                <InformationCircleIcon className="size-12 text-[#DBAE06]" />
                <div className="flex flex-col gap-1">
                  <p className="text-2xl font-semibold text-zinc-500">Dépose au Terminal 2F uniquement.</p>
                  <p className="text-2xl text-zinc-500">
                    Pour une dépose à un autre Terminal, un supplément de 10€ sera ajouté.
                  </p>
                  <p className="text-2xl text-zinc-500">Merci de le signaler au chauffeur</p>
                </div>
              </div>
            )}

            {/* Date time field */}
            <Field className="form-field">
              <Label className="form-label">Date de départ</Label>
              <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                <CalendarDaysIcon className="w-12 text-[#DBAE06]" />

                <Input
                  type="date"
                  name="date_time"
                  ref={dateTimeRef}
                  defaultValue={getTodayDate()}
                  min={getTodayDate()}
                  onChange={validateStep}
                  className="flex-1 text-3xl outline-none"
                />
              </div>
            </Field>

            {/* Time slot field */}
            <Field className="form-field">
              <Label className="form-label">Heure de départ</Label>
              <RadioGroup value={selectedTimeSlot} onChange={setSelectedTimeSlot} className="grid grid-cols-3 gap-4">
                {SHARED_RIDE_TIME_SLOTS.map((timeSlot) => (
                  <Radio
                    key={timeSlot}
                    value={timeSlot}
                    className="group flex items-center justify-center px-6 py-4 border border-zinc-300 rounded-2xl cursor-pointer data-checked:bg-yellow-50 data-checked:border-[#DBAE06] data-checked:border-2 hover:bg-zinc-50"
                  >
                    <span className="text-3xl font-medium text-zinc-900">{timeSlot}</span>
                  </Radio>
                ))}
              </RadioGroup>
            </Field>

            {/* Passengers field */}
            <Counter
              value={passengersCount}
              onIncrement={incrementPassengers}
              onDecrement={decrementPassengers}
              min={1}
              max={8}
              icon={<UsersIcon className="w-12 text-[#DBAE06]" />}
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
              icon={<BriefcaseIcon className="w-12 text-[#DBAE06]" />}
              label="Bagage(s)"
              text="Nombre de bagage(s)"
              name="luggages"
              id="luggagesId"
            />
          </TabPanel>

          {/* Ride with return panel */}
          <TabPanel className="flex flex-col gap-12">
            {/* Trip direction selector */}
            <TripDirectionSelector value={selectedDirection} name="trip_direction" onChange={setSelectedDirection} />

            {/* Hotel selection */}
            <LocationCombobox
              label="Sélectionnez votre hôtel"
              places={departureLocations}
              value={selectedDepart}
              name="hotel"
              placeholder="Rechercher un hôtel..."
              onChange={setSelectedDepart}
            />

            {/* Date time field */}
            <Field className="form-field">
              <Label className="form-label">Date de départ</Label>
              <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                <CalendarDaysIcon className="w-12 text-[#DBAE06]" />
                <Input
                  type="date"
                  name="date_time"
                  ref={dateTimeRef}
                  defaultValue={getTodayDate()}
                  min={getTodayDate()}
                  onChange={validateStep}
                  className="flex-1 text-3xl outline-none"
                />
              </div>
            </Field>

            {/* Time slot field */}
            <Field className="form-field">
              <Label className="form-label">Heure de départ</Label>
              <RadioGroup value={selectedTimeSlot} onChange={setSelectedTimeSlot} className="grid grid-cols-3 gap-4">
                {SHARED_RIDE_TIME_SLOTS.map((timeSlot) => (
                  <Radio
                    key={timeSlot}
                    value={timeSlot}
                    className="group flex items-center justify-center px-6 py-4 border border-zinc-300 rounded-2xl cursor-pointer data-checked:bg-yellow-50 data-checked:border-[#DBAE06] data-checked:border-2 hover:bg-zinc-50"
                  >
                    <span className="text-3xl font-medium text-zinc-900">{timeSlot}</span>
                  </Radio>
                ))}
              </RadioGroup>
            </Field>

            {/* Date time return field */}
            <Field className="form-field">
              <Label className="form-label">Date de retour</Label>
              <div className="flex items-center px-8 py-6 gap-6 border border-zinc-300 rounded-2xl focus-within:ring-2 focus-within:ring-zinc-500 focus-within:border-zinc-500">
                <CalendarDaysIcon className="w-12 text-[#DBAE06]" />
                <Input
                  type="date"
                  name="date_time_return"
                  ref={dateTimeReturnRef}
                  onChange={validateStep}
                  min={dateTimeRef.current?.value || getTodayDate()}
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
              icon={<UsersIcon className="w-12 text-[#DBAE06]" />}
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
              icon={<BriefcaseIcon className="w-12 text-[#DBAE06]" />}
              label="Bagage(s)"
              text="Nombre de bagage(s)"
              name="luggages"
              id="luggagesId"
            />
          </TabPanel>
        </TabPanels>

        {/* Hidden inputs for depart & destination */}
        <input type="hidden" name="depart" value={getRouteInfo().depart || ""} />
        <input type="hidden" name="destination" value={getRouteInfo().destination || ""} />
        <input type="hidden" name="time_slot" value={selectedTimeSlot || ""} />
        <input type="hidden" name="id_produit" value={getProductId() || ""} />
        <input type="hidden" name="heure_prevue" value={getFormattedDateTime()} />
      </TabGroup>
    </div>
  );
}
