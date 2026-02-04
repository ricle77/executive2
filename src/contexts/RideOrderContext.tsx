"use client";

import { createContext, type Dispatch, type ReactNode, use, useReducer } from "react";
import type { RideStep } from "@/lib/definitions";

// ─── State ───────────────────────────────────────────────────────────────────

export type CheckoutStatus = "idle" | "loading" | "success" | "failed" | "retrying";

export interface RideOrderState {
  currentStep: RideStep;
  amount: number | null;
  checkoutStatus: CheckoutStatus;
  clientTransactionId: string | null;
  retryCount: number;
  error: string | null;
}

// ─── Actions ─────────────────────────────────────────────────────────────────

export type RideOrderAction =
  | { type: "SET_STEP"; step: RideStep }
  | { type: "RATE_RECEIVED"; amount: number }
  | { type: "RATE_FAILED"; error: string }
  | { type: "CHECKOUT_STARTED"; clientTransactionId: string }
  | { type: "CHECKOUT_SUCCESS" }
  | { type: "CHECKOUT_FAILED"; error: string }
  | { type: "RETRY" };

// ─── Reducer ─────────────────────────────────────────────────────────────────

function rideOrderReducer(state: RideOrderState, action: RideOrderAction): RideOrderState {
  switch (action.type) {
    case "SET_STEP":
      return { ...state, currentStep: action.step };
    case "RATE_RECEIVED":
      return { ...state, amount: action.amount, error: null };
    case "RATE_FAILED":
      return { ...state, amount: null, error: action.error };
    case "CHECKOUT_STARTED":
      return {
        ...state,
        checkoutStatus: "loading",
        clientTransactionId: action.clientTransactionId,
        error: null,
      };
    case "CHECKOUT_SUCCESS":
      return { ...state, checkoutStatus: "success", error: null };
    case "CHECKOUT_FAILED":
      return { ...state, checkoutStatus: "failed", error: action.error };
    case "RETRY":
      return { ...state, checkoutStatus: "retrying", retryCount: state.retryCount + 1, error: null };
    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────

const RideOrderStateContext = createContext<RideOrderState | null>(null);
const RideOrderDispatchContext = createContext<Dispatch<RideOrderAction> | null>(null);

export function RideOrderProvider({ initialStep, children }: { initialStep: RideStep; children: ReactNode }) {
  const [state, dispatch] = useReducer(rideOrderReducer, {
    currentStep: initialStep,
    amount: null,
    checkoutStatus: "idle",
    clientTransactionId: null,
    retryCount: 0,
    error: null,
  });

  return (
    <RideOrderStateContext value={state}>
      <RideOrderDispatchContext value={dispatch}>{children}</RideOrderDispatchContext>
    </RideOrderStateContext>
  );
}

// ─── Consumer hooks ──────────────────────────────────────────────────────────

export function useRideOrderState(): RideOrderState {
  const context = use(RideOrderStateContext);
  if (!context) throw new Error("useRideOrderState must be used within RideOrderProvider");
  return context;
}

export function useRideOrderDispatch(): Dispatch<RideOrderAction> {
  const context = use(RideOrderDispatchContext);
  if (!context) throw new Error("useRideOrderDispatch must be used within RideOrderProvider");
  return context;
}
