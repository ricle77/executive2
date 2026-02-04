"use client";

import { Button, Field, Input, Label } from "@headlessui/react";
import Form from "next/form";
import { useActionState, useEffect } from "react";

import { associationAction } from "./action";

export default function PairingClient() {
  const [message, formAction, pending] = useActionState(associationAction, null);

  useEffect(() => {
    console.log(message);
  }, [message]);

  return (
    <>
      {/* DESKTOP VIEW */}
      <div className="hidden lg:flex flex-col h-full bg-zinc-900">
        {/* TITLES */}
        <div className="h-1/3 flex flex-col justify-center px-16 pt-28 gap-8 text-white">
          <p className="text-2xl font-bold">Association</p>
          <p className="text-lg font-semibold">Veuillez saisir les informations de la borne et du TPE.</p>
        </div>

        {/* FORM */}
        <div className="fixed bottom-0 left-0 w-full h-2/3 flex items-center justify-center bg-white rounded-t-4xl">
          <Form action={formAction} className="flex flex-col p-8 gap-8">
            {/* Success or error message display */}
            {message ? (
              <div
                className={`px-4 py-3 rounded-2xl ${message.success ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
              >
                {message.success ? message.data : message.error?.message}
              </div>
            ) : null}

            {/* User ID input */}
            <Field className="w-[30vw] flex flex-col gap-4">
              <Label htmlFor="user_id" className="text-lg font-semibold text-zinc-700">
                Identifiant de la borne
              </Label>
              <Input
                type="text"
                id="user_id"
                name="user_id"
                placeholder="Identifiant de la borne"
                className="w-full px-4 py-3 text-lg border border-zinc-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:border-zinc-500"
              />
            </Field>

            {/* TPE code input */}
            <Field className="w-[30vw] flex flex-col gap-4">
              <Label htmlFor="tpe_code" className="text-lg font-semibold text-zinc-700">
                Code du TPE
              </Label>
              <Input
                type="text"
                id="tpe_code"
                name="tpe_code"
                placeholder="Code du TPE"
                className="w-full px-4 py-3 text-lg border border-zinc-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:border-zinc-500"
              />
            </Field>

            {/* Submit button */}
            <Button
              type="submit"
              className="w-[30vw] px-4 py-3 text-xl text-white font-bold bg-zinc-900 rounded-4xl active:bg-zinc-500 disabled:opacity-50"
              disabled={pending}
            >
              {pending ? "Association en cours..." : "Associer"}
            </Button>
          </Form>
        </div>
      </div>

      {/* TERMINAL VIEW */}
      <div className="lg:hidden flex flex-col h-full bg-zinc-900">
        {/* TITLES */}
        <div className="h-1/3 flex flex-col justify-center px-16 pt-28 gap-8 text-white">
          <p className="text-5xl font-bold">Association</p>
          <p className="text-3xl font-semibold">Veuillez saisir les informations de la borne et du TPE.</p>
        </div>

        {/* FORM */}
        <div className="fixed bottom-0 left-0 w-full h-2/3 flex items-center justify-center bg-white rounded-t-4xl">
          <Form action={formAction} className="w-full flex flex-col p-16 gap-20">
            {/* Success or error message display */}
            {message ? (
              <div
                className={`px-4 py-3 rounded-2xl ${message.success ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
              >
                {message.success ? message.data : message.error?.message}
              </div>
            ) : null}

            {/* User ID input */}
            <Field className="form-field">
              <Label htmlFor="borne_identifier" className="form-label">
                Identifiant de la borne
              </Label>
              <Input
                type="text"
                id="borne_identifier"
                name="borne_identifier"
                placeholder="Identifiant de la borne"
                className="form-input"
              />
            </Field>

            {/* TPE code input */}
            <Field className="form-field">
              <Label htmlFor="tpe_code" className="form-label">
                Code du TPE
              </Label>
              <Input type="text" id="tpe_code" name="tpe_code" placeholder="Code du TPE" className="form-input" />
            </Field>

            {/* Submit button */}
            <Button
              type="submit"
              className="btn-primary cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={pending}
            >
              {pending ? "Association en cours..." : "Associer"}
            </Button>
          </Form>
        </div>
      </div>
    </>
  );
}
