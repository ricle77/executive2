"use client";

import { Button } from "@headlessui/react";
import Form from "next/form";
import { Activity, useActionState } from "react";
import { useForm } from "./FormContext";

export default function ClassicRideForm() {
  const [prevState, formAction, pending] = useActionState(() => {}, null);
  const { step } = useForm();

  return (
    <Form action={formAction}>
      <Activity mode={step === 0 ? "visible" : "hidden"}>
        <div></div>
      </Activity>

      <Activity mode={step === 1 ? "visible" : "hidden"}>
        <div></div>
      </Activity>

      <Activity mode={step === 2 ? "visible" : "hidden"}>
        <div></div>
      </Activity>

      <Activity mode={step === 3 ? "visible" : "hidden"}>
        <div></div>
      </Activity>

      <Activity mode={step === 4 ? "visible" : "hidden"}>
        <div></div>
      </Activity>

      <Button type="submit" disabled={pending}>
        Submit
      </Button>
    </Form>
  );
}
