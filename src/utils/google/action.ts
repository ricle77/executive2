"use server";

import axios, { type AxiosError, type AxiosResponse } from "axios";
import z from "zod";

const queryHeader = { "X-Goog-Api-Key": process.env.MAPS_PLATFORM_API_KEY! } as const;

const predictionSchema = z.object({ prediction: z.string(), sessionToken: z.string() });

export async function predictPlaces(input: string, sessionToken: string) {
  const { data, error, success } = predictionSchema.safeParse({ prediction: input, sessionToken });

  if (!success) {
    console.error(z.prettifyError(error));
    return { data: null, error: error.message };
  }

  const queryData = {
    input: data.prediction,
    sessionToken: data.sessionToken,
    includedRegionCodes: ["fr"],
    regionCode: "fr",
  };
  const { data: predictData, error: predictError } = await axios
    .post("https://places.googleapis.com/v1/places:autocomplete", queryData, {
      headers: {
        ...queryHeader,
        "X-Goog-FieldMask": "suggestions.placePrediction.placeId,suggestions.placePrediction.text",
      },
    })
    .then(({ data }: Readonly<AxiosResponse>) => ({ data: data.suggestions, error: null }))
    .catch((error: Readonly<AxiosError>) => {
      console.error(error.message);
      return { data: null, error: error.message };
    });

  return { data: predictData, error: predictError };
}
