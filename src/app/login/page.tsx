"use client";

import { Button, Field, Input, Label } from "@headlessui/react";
import Form from "next/form";
import { useActionState } from "react";
import { loginAction } from "./actions";

export default function LoginPage() {
  const [_message, formAction, pending] = useActionState(loginAction, null);

  return (
    <div className="flex flex-col h-full bg-zinc-900">
      <div className="h-1/3 flex flex-col justify-center px-16 pt-28 gap-8 text-white">
        <p className="text-5xl font-bold">Connexion</p>
        <p className="text-3xl font-semibold">
          Veuillez saisir les informations de connexion de la borne.
        </p>
      </div>
      <div className="fixed bottom-0 left-0 w-full h-2/3 flex items-center justify-center bg-white rounded-t-4xl">
        <Form action={formAction} className="w-full flex flex-col p-16 gap-20">
          <Field className="form-field">
            <Label htmlFor="username" className="form-label">
              Identifiant
            </Label>
            <Input
              type="text"
              name="username"
              placeholder="Identifiant de la borne"
              className="form-input"
            />
          </Field>
          <Field className="form-field">
            <Label htmlFor="password" className="form-label">
              Mot de passe
            </Label>
            <Input
              type="password"
              name="password"
              placeholder="Mot de passe"
              className="form-input"
            />
          </Field>
          <Button type="submit" className="btn-primary" disabled={pending}>
            Se connecter
          </Button>
        </Form>
      </div>
    </div>
  );
}
