"use client";

import { Button, Field, Label, Input } from "@headlessui/react";
import Form from "next/form";
import { useActionState, useEffect } from "react";
import { loginAction } from "./actions";

export default function LoginPage() {
  const [message, formAction, pending] = useActionState(loginAction, null);

  useEffect(() => console.log(message), [message]);

  return (
    <div className="flex flex-col h-full bg-zinc-900">
      <div className="px-16 py-32 text-white">
        <p className="mb-8 text-5xl font-bold">Connexion</p>
        <p className="text-3xl font-semibold">Veuillez saisir les informations de connexion de la borne.</p>
      </div>
      <div className="flex grow items-center justify-center p-16 bg-white rounded-t-4xl">
        <Form action={formAction} className="w-full flex flex-col gap-20">
          <Field className={"flex flex-col w-full gap-3"}>
            <Label htmlFor="username" className={"form-label"}>
              Identifiant
            </Label>
            <Input type="text" name="username" placeholder="Identifiant de la borne" className="form-input" />
          </Field>
          <Field className={"flex flex-col w-full gap-3"}>
            <Label htmlFor="password" className={"form-label"}>
              Mot de passe
            </Label>
            <Input type="password" name="password" placeholder="Mot de passe" className="form-input" />
          </Field>
          <Button type="submit" className="btn-primary" disabled={pending}>
            Se connecter
          </Button>
        </Form>
      </div>
    </div>
  );
}
