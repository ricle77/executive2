import { Field, Label } from "@headlessui/react";
import type { ReactNode } from "react";

interface CounterProps {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  icon: ReactNode;
  label: string;
  text: string;
  name: string; // hidden input
  id?: string;
}

export default function Counter({
  value,
  onIncrement,
  onDecrement,
  min = 0,
  max = 8,
  disabled = false,
  icon,
  label,
  text,
  name,
  id,
}: CounterProps) {
  return (
    <Field className="form-field">
      <Label className="form-label">{label}</Label>
      <div className="flex flex-1 items-center gap-6 px-8 py-6 border border-zinc-300 rounded-2xl">
        {icon}

        <span className="flex-1 text-3xl text-zinc-900">{text}</span>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onDecrement}
            disabled={disabled || value <= min}
            aria-label={`Diminuer ${label.toLowerCase()}`}
            className="w-16 h-16 text-zinc-900 text-3xl font-bold border border-zinc-300 rounded-full active:bg-zinc-100 disabled:opacity-30 focus:outline-none focus:ring-2 focus:ring-zinc-500"
          >
            -
          </button>
          <span className="text-3xl font-semibold min-w-16 text-center">
            {value}
          </span>
          <button
            type="button"
            onClick={onIncrement}
            disabled={disabled || value >= max}
            aria-label={`Augmenter ${label.toLowerCase()}`}
            className="w-16 h-16 text-zinc-900 text-3xl font-bold border border-zinc-300 rounded-full active:bg-zinc-100 disabled:opacity-30 focus:outline-none focus:ring-2 focus:ring-zinc-500"
          >
            +
          </button>
        </div>
      </div>
      <input type="hidden" name={name} id={id} value={value} />
    </Field>
  );
}
