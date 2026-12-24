import { createContext } from "react";

/** What RadioGroup shares with every Radio inside it. */
export interface RadioGroupContextValue {
  /** One name for all the radios: the browser then allows only one choice and moves with the arrows. */
  name: string;
}

// null outside a RadioGroup: a Radio can also be used on its own, with its own name.
export const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);
