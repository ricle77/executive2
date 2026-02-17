"use client";

import { createContext, use } from "react";
import { create, type StoreApi, type UseBoundStore } from "zustand";

/* -------------------------------------------------------------------------- */
/*                                   TYPES                                    */
/* -------------------------------------------------------------------------- */

type FormStore = {
  formData: Map<string, string>;
  set: (key: string, value: string) => void;

  step: number;
  prev: () => void;
  next: () => void;
};
type ContextType = { store: UseBoundStore<StoreApi<FormStore>> };

/* -------------------------------------------------------------------------- */
/*                                  CONTEXT                                   */
/* -------------------------------------------------------------------------- */

const FormContext = createContext<ContextType | null>(null);

/* -------------------------------------------------------------------------- */
/*                                  PROVIDER                                  */
/* -------------------------------------------------------------------------- */

export default function FormProvider({ children }: Readonly<React.PropsWithChildren>) {
  const store = create<FormStore>((set) => ({
    formData: new Map(),
    set: (key: string, value: string) => set((state) => ({ formData: new Map(state.formData.set(key, value)) })),

    step: 0,
    prev: () => set((state) => ({ step: state.step > 0 ? state.step - 1 : state.step })),
    next: () => set((state) => ({ step: state.step + 1 })),
  }));

  return <FormContext value={{ store }}>{children}</FormContext>;
}

/* -------------------------------------------------------------------------- */
/*                                    HOOK                                    */
/* -------------------------------------------------------------------------- */

export function useForm(): FormStore {
  const context = use(FormContext);

  if (!context) {
    throw new Error("useForm must be used within a FormProvider");
  }

  return context.store();
}
