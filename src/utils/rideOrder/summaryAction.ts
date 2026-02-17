"use server";

import { z } from "zod/mini";

import { GetRateModel } from "@/lib/logipax/GetRateModel";
import { Failure, Success } from "../functions/result";
import { createLogipaxClient } from "../Logipax";

const schema = GetRateModel;

export async function summaryAction(formData: FormData) {
  const { success, data, error } = schema.safeParse(Object.fromEntries(formData));

  if (!success) {
    console.error(z.prettifyError(error));
    return Failure(error);
  }

  const logipaxClient = await createLogipaxClient();
  const rate = await logipaxClient.get_rate(data);

  return Success(rate);
}
