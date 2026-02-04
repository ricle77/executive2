"use client";

import { useCallback, useReducer } from "react";
import { type CheckoutData, type CheckoutResult, checkoutAction } from "@/app/checkout/action";

const MAX_RETRIES = 3;
const RETRY_DELAYS = [1000, 2000, 4000]; // Exponential backoff in ms

type CheckoutState = {
  status: "idle" | "loading" | "success" | "failed" | "retrying";
  data: CheckoutData | null;
  error: string | null;
  retryCount: number;
};

type CheckoutAction =
  | { type: "START" }
  | { type: "SUCCESS"; payload: CheckoutData }
  | { type: "FAILURE"; payload: string }
  | { type: "RETRY_START" }
  | { type: "RESET" };

const initialState: CheckoutState = {
  status: "idle",
  data: null,
  error: null,
  retryCount: 0,
};

function checkoutReducer(state: CheckoutState, action: CheckoutAction): CheckoutState {
  switch (action.type) {
    case "START":
      return { ...state, status: "loading", error: null };
    case "SUCCESS":
      return { ...state, status: "success", data: action.payload, error: null };
    case "FAILURE":
      return { ...state, status: "failed", error: action.payload };
    case "RETRY_START":
      return { ...state, status: "retrying", retryCount: state.retryCount + 1, error: null };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function useCheckout(amountInCents: number) {
  const [state, dispatch] = useReducer(checkoutReducer, initialState);

  const executeCheckout = useCallback(async (): Promise<CheckoutResult> => {
    return checkoutAction(amountInCents);
  }, [amountInCents]);

  const startCheckout = useCallback(async () => {
    dispatch({ type: "START" });

    const result = await executeCheckout();

    if (result.success) {
      dispatch({ type: "SUCCESS", payload: result.data });
    } else {
      dispatch({ type: "FAILURE", payload: result.error.message });
    }

    return result;
  }, [executeCheckout]);

  const retry = useCallback(async () => {
    if (state.retryCount >= MAX_RETRIES) {
      dispatch({ type: "FAILURE", payload: "Nombre maximum de tentatives atteint." });
      return;
    }

    dispatch({ type: "RETRY_START" });

    // Exponential backoff
    const delayMs = RETRY_DELAYS[state.retryCount] ?? RETRY_DELAYS[RETRY_DELAYS.length - 1];
    await delay(delayMs);

    const result = await executeCheckout();

    if (result.success) {
      dispatch({ type: "SUCCESS", payload: result.data });
    } else {
      dispatch({ type: "FAILURE", payload: result.error.message });
    }
  }, [state.retryCount, executeCheckout]);

  const reset = useCallback(() => {
    dispatch({ type: "RESET" });
  }, []);

  const canRetry = state.status === "failed" && state.retryCount < MAX_RETRIES;
  const remainingRetries = MAX_RETRIES - state.retryCount;

  return {
    ...state,
    startCheckout,
    retry,
    reset,
    canRetry,
    remainingRetries,
  };
}
